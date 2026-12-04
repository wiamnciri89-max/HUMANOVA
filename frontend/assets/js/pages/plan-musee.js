import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { getRooms } from '../services/statisticsService.js';

const roomCategoryMap = {
  'climat-energie': 'Climat & Énergie',
  'sante-biotech': 'Santé & Biotech',
  'numerique-ia': 'Numérique & IA',
  'espace-exploration': 'Espace',
  'societe-solidarite': 'Société & Solidarité',
  'insolite-lepine': 'Insolite'
};

document.addEventListener('DOMContentLoaded', async () => {
  const wrapper = document.getElementById('canvas-wrapper');
  const infoPanel = document.getElementById('room-info-panel');
  const fallbackList = document.getElementById('rooms-fallback-list');

  const rooms = await getRooms();

  function selectRoom(room) {
    const catParam = encodeURIComponent(roomCategoryMap[room.id] || 'all');
    infoPanel.innerHTML = `
      <span style="display:inline-block; width:12px; height:12px; border-radius:50%; background:${room.color}; margin-right:6px;"></span>
      <strong>${room.name}</strong>
      <p style="font-size: 0.9rem; color: var(--color-accent); margin: 0.35rem 0;">${room.theme}</p>
      <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1rem;">${room.summary}</p>
      <a href="collections.html?category=${catParam}" class="btn btn--primary" style="width:100%; text-align:center;">Visiter la salle</a>
    `;
  }

  // Remplissage de l'alternative HTML/2D obligatoire
  fallbackList.innerHTML = rooms.map((room, index) => `
    <li>
      <button type="button" data-room-idx="${index}" class="btn btn--outline" style="width:100%; text-align:left; padding: 0.5rem 0.75rem; font-size:0.9rem;">
        <span style="display:inline-block; width:10px; height:10px; background:${room.color}; margin-right:6px;"></span>
        ${room.name}
      </button>
    </li>
  `).join('');

  fallbackList.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const room = rooms[Number(btn.dataset.roomIdx)];
      selectRoom(room);
      highlightMesh(Number(btn.dataset.roomIdx));
    });
  });

  // Initialisation Three.js
  let scene, camera, renderer, controls;
  const roomMeshes = [];

  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);

    camera = new THREE.PerspectiveCamera(45, wrapper.clientWidth / wrapper.clientHeight, 0.1, 100);
    camera.position.set(0, 14, 16);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(wrapper.clientWidth, wrapper.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    wrapper.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI / 2.1; // Empêche de passer sous le sol
    controls.minDistance = 8;
    controls.maxDistance = 30;

    // Lumières
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight.position.set(10, 20, 10);
    scene.add(dirLight);

    // Socle & couloir central du musée
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.3, 11),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    floor.position.y = -0.15;
    scene.add(floor);

    const corridor = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.4, 2),
      new THREE.MeshStandardMaterial({ color: 0x334155 })
    );
    corridor.position.y = 0.2;
    scene.add(corridor);

    // Placement des 6 pavillons (3 au nord, 3 au sud)
    const positions = [
      [-5, 1, -3.2], [0, 1, -3.2], [5, 1, -3.2],
      [-5, 1,  3.2], [0, 1,  3.2], [5, 1,  3.2]
    ];

    rooms.forEach((room, idx) => {
      const geo = new THREE.BoxGeometry(3.8, 1.8, 3.2);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(room.color),
        roughness: 0.4
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...positions[idx]);
      mesh.userData = { roomIndex: idx, baseColor: new THREE.Color(room.color) };
      scene.add(mesh);
      roomMeshes.push(mesh);
    });

    function highlightMesh(activeIdx) {
      roomMeshes.forEach((m, i) => {
        m.scale.set(1, i === activeIdx ? 1.25 : 1, 1);
        m.material.emissive.setHex(i === activeIdx ? 0x333333 : 0x000000);
      });
    }

    // Raycasting au clic / tap
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    renderer.domElement.addEventListener('pointerdown', (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(roomMeshes);
      if (intersects.length > 0) {
        const idx = intersects[0].object.userData.roomIndex;
        highlightMesh(idx);
        selectRoom(rooms[idx]);
      }
    });

    // Boutons caméra
    document.getElementById('btn-reset-cam')?.addEventListener('click', () => {
      camera.position.set(0, 14, 16);
      controls.target.set(0, 0, 0);
    });

    document.getElementById('btn-top-view')?.addEventListener('click', () => {
      camera.position.set(0, 22, 0.1);
      controls.target.set(0, 0, 0);
    });

    window.addEventListener('resize', () => {
      camera.aspect = wrapper.clientWidth / wrapper.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(wrapper.clientWidth, wrapper.clientHeight);
    });

    function animate() {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();
  } catch (e) {
    wrapper.innerHTML = `<p style="color:#fff; padding:2rem;">WebGL indisponible sur cet appareil. Utilisez la liste des salles à droite.</p>`;
  }
});