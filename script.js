/* =========================================
   ELVORA HOUSE — 3D Crimson Red Scene & Interactions
   ========================================= */

// 1. Dynamic Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Sticky Navbar & Mobile Menu Toggle
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// 3. Scroll Reveal Observer
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 4. Interactive 3D Card Tilt Effect
const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
});

// 5. Auto-Fill Package Selection in Enquiry Form
const packageButtons = document.querySelectorAll('.select-pkg-btn');
const serviceSelect = document.getElementById('requiredService');

packageButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const chosenPackage = btn.getAttribute('data-package');
    if (chosenPackage && serviceSelect) {
      serviceSelect.value = chosenPackage;
    }
  });
});

// 6. Enquiry Form Submission Handler
const enquiryForm = document.getElementById('enquiry-form');
const formStatus = document.getElementById('form-status');

if (enquiryForm) {
  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('yourName').value.trim();
    const business = document.getElementById('businessName').value.trim();
    const service = document.getElementById('requiredService').value;

    formStatus.textContent = `Thank you, ${name}! Your enquiry for ${business} (${service}) has been recorded. ELVORA HOUSE will connect with you shortly.`;
    enquiryForm.reset();
  });
}

// 7. Three.js 3D Crimson Red Background Animation
(function initThreeScene() {
  const canvas = document.getElementById('bg-3d-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x060305, 0.035);

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 22;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Red & Warm Lighting
  const ambientLight = new THREE.AmbientLight(0xffccd5, 0.5);
  scene.add(ambientLight);

  const brightRedLight = new THREE.PointLight(0xff1e38, 3.8, 65);
  brightRedLight.position.set(12, 10, 14);
  scene.add(brightRedLight);

  const deepCrimsonLight = new THREE.PointLight(0x991b1b, 3.5, 65);
  deepCrimsonLight.position.set(-14, -8, 12);
  scene.add(deepCrimsonLight);

  // Main 3D Sculpture Group
  const sculptureGroup = new THREE.Group();
  sculptureGroup.position.set(6, 0, -2);
  scene.add(sculptureGroup);

  // Wireframe Icosahedron Core in Neon Red
  const coreGeo = new THREE.IcosahedronGeometry(5.2, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xff1e38,
    wireframe: true,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.9,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  sculptureGroup.add(coreMesh);

  // Glowing Crimson Inner Core
  const innerGeo = new THREE.OctahedronGeometry(3.0, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    metalness: 0.75,
    roughness: 0.2,
    emissive: 0x450a0a,
    emissiveIntensity: 0.85,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  sculptureGroup.add(innerMesh);

  // Orbital Red Torus Rings
  const ringGeo1 = new THREE.TorusGeometry(7.4, 0.08, 16, 100);
  const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xff1e38, transparent: true, opacity: 0.65 });
  const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
  ring1.rotation.x = Math.PI / 3;
  sculptureGroup.add(ring1);

  const ringGeo2 = new THREE.TorusGeometry(8.8, 0.06, 16, 100);
  const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.45 });
  const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
  ring2.rotation.y = Math.PI / 4;
  sculptureGroup.add(ring2);

  // Floating Red & Ember 3D Particle Field
  const particleCount = 1150;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 70;
    positions[i + 1] = (Math.random() - 0.5) * 70;
    positions[i + 2] = (Math.random() - 0.5) * 55;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0xff4d63,
    size: 0.15,
    transparent: true,
    opacity: 0.78,
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Mouse & Scroll Parallax Tracking
  let mouseX = 0;
  let mouseY = 0;
  let scrollY = window.scrollY;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animation Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    // Rotate 3D Sculpture
    coreMesh.rotation.y = elapsed * 0.25;
    coreMesh.rotation.x = elapsed * 0.14;
    innerMesh.rotation.y = -elapsed * 0.4;
    innerMesh.rotation.z = elapsed * 0.2;
    ring1.rotation.z = elapsed * 0.3;
    ring2.rotation.x = -elapsed * 0.25;

    // Gentle Particle Drift
    particles.rotation.y = elapsed * 0.03;
    particles.rotation.x = elapsed * 0.015;

    // Scroll & Mouse Reaction
    const scrollFactor = scrollY * 0.0025;
    sculptureGroup.position.y = Math.sin(elapsed * 0.8) * 0.4 - scrollFactor * 1.4;
    sculptureGroup.rotation.z = scrollFactor * 0.5;

    camera.position.x += (mouseX * 1.8 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 1.4 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();
})();