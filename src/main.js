import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 3;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(2, 2, 2);
scene.add(light);

const fieldgeometry = new THREE.PlaneGeometry(10, 20);
const fieldmaterial = new THREE.MeshStandardMaterial({
  color: "#7CFC00"
});
const field = new THREE.Mesh(fieldgeometry, fieldmaterial);
field.rotation.x = -Math.PI / 2;
field.receiveShadow = true;
scene.add(field);

const linegeometry = new THREE.PlaneGeometry(10, 0.15);
const linematerial = new THREE.MeshBasicMaterial({
  color: "white"
});
const line = new THREE.Mesh(linegeometry, linematerial);
line.rotation.x = -Math.PI / 2;
line.position.set(0, 0.01, 0);
scene.add(line);

const line1 = new THREE.Mesh(linegeometry, linematerial);
line1.rotation.x = -Math.PI / 2;
line1.position.set(0, 0.01, 10);
scene.add(line1);

const line2 = new THREE.Mesh(linegeometry, linematerial);
line2.rotation.x = -Math.PI / 2;
line2.position.set(0, 0.01, -10);
scene.add(line2);

const rgeometry = new THREE.PlaneGeometry(0.2, 20);
const line3 = new THREE.Mesh(rgeometry, linematerial);
line3.rotation.x = -Math.PI / 2;
line3.position.set(5, 0.01, 0);
scene.add(line3);

const line4 = new THREE.Mesh(rgeometry, linematerial);
line4.rotation.x = -Math.PI / 2;
line4.position.set(-5, 0.01, 0);
scene.add(line4);

const reGeometry = new THREE.PlaneGeometry(3, 1.5);
const reMaterial = new THREE.MeshBasicMaterial({
  color: "white"
});
const edgesGeo = new THREE.EdgesGeometry(reGeometry);
const hollowRect = new THREE.LineSegments(edgesGeo, reMaterial);
const hollowRect1 = new THREE.LineSegments(edgesGeo, reMaterial);
hollowRect1.rotation.x = -Math.PI / 2;
hollowRect1.position.set(0, 0.01, -9.3);
scene.add(hollowRect1);
hollowRect.rotation.x = -Math.PI / 2;
hollowRect.position.set(0, 0.01, 9.3);
scene.add(hollowRect);

const recGeometry = new THREE.PlaneGeometry(6, 3);
const recMaterial = new THREE.MeshBasicMaterial({
  color: "white"
});
const edgesGeoBig = new THREE.EdgesGeometry(recGeometry);
const hollowRect2 = new THREE.LineSegments(edgesGeoBig, recMaterial);
const hollowRect3 = new THREE.LineSegments(edgesGeoBig, recMaterial);
hollowRect3.rotation.x = -Math.PI / 2;
hollowRect3.position.set(0, 0.01, -8.5);
scene.add(hollowRect3);
hollowRect2.rotation.x = -Math.PI / 2;
hollowRect2.position.set(0, 0.01, 8.5);
scene.add(hollowRect2);

const ringGeometry = new THREE.RingGeometry(1.5, 1.6, 30);
const ringMaterial = new THREE.MeshBasicMaterial({
  color: "white"
});
const ring = new THREE.Mesh(ringGeometry, ringMaterial);
ring.rotation.x = -Math.PI / 2;
ring.position.set(0, 0.1, 0);
scene.add(ring);

function addCircle(radius, x, z) {
  const circleGeometry = new THREE.CircleGeometry(radius, 32);
  const circleMaterial = new THREE.MeshBasicMaterial({
    color: "white"
  });
  const circle = new THREE.Mesh(circleGeometry, circleMaterial);
  circle.rotation.x = -Math.PI / 2;
  circle.position.set(x, 0.1, z);
  scene.add(circle);
  return circle;
}
addCircle(0.15, 0, 0);
addCircle(0.15, 0, 7.8);
addCircle(0.15, 0, -7.8);

function addPenaltyArc(z, thetaStart) {
  const arc = new THREE.Mesh(
    new THREE.RingGeometry(1.52, 1.58, 64, 1, thetaStart, (2 * Math.PI) / 3),
    new THREE.MeshBasicMaterial({
      color: "white"
    })
  );
  arc.rotation.x = -Math.PI / 2;
  arc.position.set(0, 0.1, z);
  scene.add(arc);
  return arc;
}

addPenaltyArc(7.8, Math.PI / 6);
addPenaltyArc(-7.8, (7 * Math.PI) / 6);

const planeGeometry = new THREE.PlaneGeometry(20,30)
const planeMaterial = new THREE.MeshBasicMaterial({
  color:"gray"
})
const stadiumGround = new THREE.Mesh(planeGeometry, planeMaterial)
stadiumGround.rotation.x = -Math.PI / 2;
stadiumGround.position.set(0,-0.1,0)
scene.add(stadiumGround)

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();