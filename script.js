var scene, camera, renderer, clock, mixer, actions = [], mode;

init();

function init() {
  const assetPath = './';

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xaaaaff);

  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(0, 5, 10);
  camera.lookAt(0, 1, 0);

  renderer = new THREE.WebGLRenderer();
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  clock = new THREE.Clock();

  const ambient = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
  scene.add(ambient);

  const light = new THREE.DirectionalLight(0xffffff);
  light.position.set(0, 10, 2);
  scene.add(light);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1, 0);
  controls.update();

  mode = 'Dance';
  const btn = document.getElementById("btn");

  btn.addEventListener('click', function () {
    if (actions.length > 0) {
      if (mode === "Dance") {
        actions.forEach(action => {
          action.timeScale = 1;
          action.reset();
          action.play();
        });
      }
    }
  });

  const loader = new THREE.GLTFLoader();
  loader.load(assetPath + 'models/dancer.glb', function (gltf) {
    const model = gltf.scene;
    model.position.y = 1;
    scene.add(model);

    mixer = new THREE.AnimationMixer(model);
    const animations = gltf.animations;

    animations.forEach(clip => {
      const action = mixer.clipAction(clip);
      actions.push(action);
    });
  });

  window.addEventListener('resize', resize, false);

  animate();

  function animate() {
    requestAnimationFrame(animate);

    if (mixer) {
      mixer.update(clock.getDelta());
    }

    renderer.render(scene, camera);
  }

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
