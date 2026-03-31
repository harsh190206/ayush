import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

export type CharacterGender = "male" | "female";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  gender: CharacterGender = "male"
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc?v=2",
          "MyCharacter12"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);

            const applyGenderVisuals = (mesh: THREE.Mesh) => {
              if (!mesh.material) return;
              const material = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;

              if (gender === "female") {
                if (/body|torso|chest|shirt/i.test(mesh.name)) {
                  material.color = new THREE.Color("#FFB6D1");
                  material.emissive = new THREE.Color("#FFD6E9");
                  material.roughness = 0.42;
                } else if (/pant|leg|lower/i.test(mesh.name)) {
                  material.color = new THREE.Color("#8A2BE2");
                  material.emissive = new THREE.Color("#6A0DAD");
                  material.roughness = 0.44;
                } else if (/hair|head/i.test(mesh.name)) {
                  material.color = new THREE.Color("#F4A6C6");
                  material.emissive = new THREE.Color("#FAD5E6");
                  material.roughness = 0.35;
                } else if (/skin|face|neck/i.test(mesh.name)) {
                  material.color = new THREE.Color("#FFD5C7");
                  material.roughness = 0.5;
                }
              } else {
                if (/body|torso|chest|shirt/i.test(mesh.name)) {
                  material.color = new THREE.Color("#666666");
                  material.roughness = 0.55;
                } else if (/pant|leg|lower/i.test(mesh.name)) {
                  material.color = new THREE.Color("#333333");
                  material.roughness = 0.6;
                } else if (/hair|head/i.test(mesh.name)) {
                  material.color = new THREE.Color("#444444");
                  material.roughness = 0.45;
                } else if (/skin|face|neck/i.test(mesh.name)) {
                  material.color = new THREE.Color("#E0CFA5");
                  material.roughness = 0.5;
                }
              }

              mesh.material = material;
            };

            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                applyGenderVisuals(mesh);

                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });

            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            const footR = character.getObjectByName("footR");
            const footL = character.getObjectByName("footL");
            if (footR) footR.position.y = 3.36;
            if (footL) footL.position.y = 3.36;

            // Monitor scale is handled by GsapScroll.ts animations

            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
