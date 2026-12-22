// duck.js: builds the duck in Three.js from geometry that the Rust/WebAssembly loader reads out of the .glb
import init, { load_glb } from './glb_loader.js';

// Turns the bytes of a .glb into a THREE.Group (no scene, lights or network involved).
// Call `await init()` (or initSync) once before this.
export function buildDuck(THREE, glbBytes) {
    const model = load_glb(glbBytes);
    const group = new THREE.Group();

    for (let i = 0; i < model.piece_count(); i++) {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(model.positions(i), 3));

        const normals = model.normals(i);
        if (normals.length) geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));

        const uvs = model.uvs(i);
        if (uvs.length) geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

        geometry.setIndex(new THREE.BufferAttribute(model.indices(i), 1));
        if (!normals.length) geometry.computeVertexNormals();

        const [r, g, b, a] = model.color(i);
        const material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(r, g, b),
            opacity: a,
            transparent: a < 1,
            roughness: 0.5,
            metalness: 0,
            side: model.double_sided(i) ? THREE.DoubleSide : THREE.FrontSide,
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.name = model.name(i);
        // the node's own position / rotation / scale from the file
        mesh.matrixAutoUpdate = false;
        mesh.matrix.fromArray(model.matrix(i));
        group.add(mesh);
    }

    model.free();
    return group;
}

// Loads Featherball.glb, adds the duck and its light to the scene.
export async function addDuck(scene, glbUrl = '/Javascript%20Files/3D%20Objects/Featherball.glb') {
    const THREE = window.THREE;
    await init();

    const response = await fetch(glbUrl);
    if (!response.ok) throw new Error(`Could not load ${glbUrl} (${response.status})`);
    const duck = buildDuck(THREE, new Uint8Array(await response.arrayBuffer()));

    duck.position.set(0, -7, 4);
    duck.scale.set(0.3, 0.3, 0.3);
    scene.add(duck);

    // The duck uses lit materials, so it brings its own light (same values as before).
    const light = new THREE.DirectionalLight(0xffffff, 3);
    light.position.set(0, -4, 4);
    light.target.position.set(0, -7, 4);
    scene.add(light);
    scene.add(light.target);

    window.featherball = duck;
    return duck;
}
