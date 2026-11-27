import { PerspectiveCamera, Group, Vector3, Object3D } from "three";
import { threeSizes } from "../utils/sizes";
import { isTouch } from "../../utils/observer";
import gsap from "gsap";
import { scene } from "./scene";
import { waypoints } from "../../animations/waypoints";
import { sceneWeights, sceneWeightsInOut } from "../../animations/scenes";
import { sizes } from "../../utils/sizes";

const PARALLAX_INTENSITY = 1;
const PARALLAX_SPEED = 0.6;
const contactLandscape = {
  position: new Vector3(0, -8.5, 9),
  focus: new Vector3(0, -10.5, 0),
};

// Portrait contact framing. The heading, buttons and social links take a
// fixed block of pixels at the top of the screen, so the avatar has to sit
// lower and smaller on short phones than on tall ones, or its head ends up
// behind the copy. Framing is interpolated by viewport aspect (height / width).
const contactPortrait = {
  tall: { aspect: 2.1, position: new Vector3(0, -6.7, 15), focus: new Vector3(0, -8, 0) },
  // Short phones also nudge the avatar right, away from the left-aligned copy.
  short: { aspect: 1.75, position: new Vector3(-0.4, -3.5, 20), focus: new Vector3(-0.4, -5.95, 0) },
};
const contactPortraitPosition = new Vector3();
const contactPortraitFocus = new Vector3();

const updateContactPortraitFraming = () => {
  const { tall, short } = contactPortrait;
  const aspect = sizes.height / Math.max(sizes.width, 1);
  const t = Math.min(Math.max((aspect - short.aspect) / (tall.aspect - short.aspect), 0), 1);

  contactPortraitPosition.lerpVectors(short.position, tall.position, t);
  contactPortraitFocus.lerpVectors(short.focus, tall.focus, t);
};

const instance = new PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.01, 100);

const parallaxGroup = new Group();
scene.instance.add(parallaxGroup);
parallaxGroup.add(instance);

const cursor = { x: 0, y: 0 };

const init = () => {
  threeSizes.on("resize", resize);
  resize();

  if (!isTouch()) {
    window.addEventListener("mousemove", handleMouseMove);
  }

  gsap.ticker.add(tick);
  tick();
};

const handleMouseMove = (event: MouseEvent) => {
  cursor.x = event.clientX / threeSizes.width - 0.5;
  cursor.y = event.clientY / threeSizes.height - 0.5;
};

const updateParallax = (object: Object3D) => {
  const delta = gsap.ticker.deltaRatio();
  const parallaxX = cursor.x * PARALLAX_INTENSITY;
  const parallaxY = -cursor.y * PARALLAX_INTENSITY;
  const byX = (parallaxX - object.position.x) * PARALLAX_SPEED * 0.1 * delta;
  const byY = (parallaxY - object.position.y) * PARALLAX_SPEED * 0.1 * delta;
  if (byX < 0.05 && byX > -0.05) object.position.x += byX;
  if (byY < 0.05 && byY > -0.05) object.position.y += byY;
};

const calculateContactTransform = () => {
  const isLandscape = sizes.isLandscape;
  const isMd = sizes.matchMedia("md");

  const inProgress = 1 - sceneWeightsInOut.contact.in;
  const outProgress = sceneWeightsInOut.contact.out;

  if (!isLandscape) {
    updateContactPortraitFraming();
    instance.position.copy(contactPortraitPosition);
    instance.lookAt(contactPortraitFocus);
    return;
  }

  instance.position.copy(contactLandscape.position);
  if (isMd) {
    instance.position.y += inProgress * 4;
    instance.position.y -= outProgress * 4;
  }

  instance.lookAt(contactLandscape.focus);
};

const tick = () => {
  const isContact = sceneWeights.contact > 0.001;

  if (isContact === false) {
    instance.position.copy(waypoints.position);

    if (sizes.matchMedia("md")) {
      instance.position.y -= sceneWeightsInOut.about.out * 2.75;
    }
  }

  updateParallax(parallaxGroup);

  if (isContact) {
    calculateContactTransform();
  } else {
    instance.lookAt(waypoints.focus);
  }
};

const resize = () => {
  instance.aspect = threeSizes.width / threeSizes.height;
  instance.updateProjectionMatrix();
};

const project = (point: Vector3): { x: number; y: number } => {
  const projected = point.clone();
  projected.project(instance);

  const x = projected.x * threeSizes.width * 0.5;
  const y = -projected.y * threeSizes.height * 0.5;

  return { x, y };
};

const destroy = () => {
  threeSizes.off("resize", resize);
  gsap.ticker.remove(tick);
  window.removeEventListener("mousemove", handleMouseMove);
  cursor.x = 0;
  cursor.y = 0;
};

export const camera = { init, destroy, instance, parallaxGroup, updateParallax, project };
