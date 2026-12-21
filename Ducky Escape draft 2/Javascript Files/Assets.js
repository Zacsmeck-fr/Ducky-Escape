window.loadAssets = function() {
    
    const geometryst = new THREE.BoxGeometry(15, 7, 1, 32, 32).toNonIndexed();
    const frontwallcolor1 = new THREE.Color("#7a6530");
    const frontwallcolor2 = new THREE.Color("#efac48");
    const materialst = new THREE.MeshBasicMaterial({ vertexColors: true });
    const materialnd = new THREE.MeshBasicMaterial({ color: "#7a6530"});
    const frontwallcolors = [];
    const positions = geometryst.attributes.position;

    for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        let t = (x) / 15;
        t = t * t * (3 - 2 * t);
        const mixed = frontwallcolor1.clone().lerp(frontwallcolor2, t);
        frontwallcolors.push(mixed.r, mixed.g, mixed.b);
    }

    geometryst.setAttribute('color', new THREE.Float32BufferAttribute(frontwallcolors, 3));

    const geometrystair = new THREE.BoxGeometry(0.5, 0.5, 1.5);
    const materialstair = new THREE.MeshBasicMaterial({ color: "#f77151" });

    window.frontwall = new THREE.Mesh(geometryst, materialst);
    window.frontwall2 = new THREE.Mesh(geometryst, materialst);

    const geometrynd = new THREE.BoxGeometry(1, 14, 15);
    window.sideWall = new THREE.Mesh(geometrynd, materialnd);
    
    frontwall.position.y = -6.5;
    frontwall.position.z = 0;
    scene.add(frontwall);

    frontwall2.position.y = 0.5;
    frontwall2.position.z = 0;
    scene.add(frontwall2);

    sideWall.position.x = -8;
    sideWall.position.y = -2.5;
    scene.add(sideWall);

    const geometryfloor = new THREE.BoxGeometry(15, 1, 15).toNonIndexed();
    const materialfloor = new THREE.MeshBasicMaterial({ color: "#8a7440" });

    window.floor1 = new THREE.Mesh(geometryfloor, materialfloor);

    floor1.position.y = -10;
    floor1.position.z = 0;
    scene.add(floor1);

    const holeMinX = 1, holeMaxX = 7, holeMinZ = 1, holeMaxZ = 7;
    const floorMinX = -7.5, floorMaxX = 7.5, floorMinZ = -7.5, floorMaxZ = 7.5;

    const geometryceilLeft = new THREE.BoxGeometry(
        holeMinX - floorMinX,
        1,
        floorMaxZ - floorMinZ
    );

    window.ceilLeft = new THREE.Mesh(geometryceilLeft, materialfloor);
    ceilLeft.position.set((floorMinX + holeMinX) / 2, -3.5, 0);
    scene.add(ceilLeft);

    const geometryceilRight = new THREE.BoxGeometry(
        floorMaxX - holeMaxX,
        1,
        floorMaxZ - floorMinZ
    );

    window.ceilRight = new THREE.Mesh(geometryceilRight, materialfloor);
    ceilRight.position.set((holeMaxX + floorMaxX) / 2, -3.5, 0);
    scene.add(ceilRight);

    const geometryceilBack = new THREE.BoxGeometry(
        holeMaxX - holeMinX,
        1,
        holeMinZ - floorMinZ
    );

    window.ceilBack = new THREE.Mesh(geometryceilBack, materialfloor);
    ceilBack.position.set(
        (holeMinX + holeMaxX) / 2,
        -3.5,
        (floorMinZ + holeMinZ) / 2
    );
    scene.add(ceilBack);

    const geometryceilFront = new THREE.BoxGeometry(
        holeMaxX - holeMinX,
        1,
        floorMaxZ - holeMaxZ
    );

    window.ceilFront = new THREE.Mesh(geometryceilFront, materialfloor);
    ceilFront.position.set(
        (holeMinX + holeMaxX) / 2,
        -3.5,
        (holeMaxZ + floorMaxZ) / 2
    );
    scene.add(ceilFront);

    window.StepPos = [];

    for (let i = 0; i < 35; i++) {
        StepPos.push([
            4 + 1 * Math.cos(i * (Math.PI / 12)),
            -9.5 + i * 0.2,
            4 + 1 * Math.sin(i * (Math.PI / 12))
        ]);
    }

    window.stairs = [];

    for (let i = 0; i < 35; i++) {
        const step = new THREE.Mesh(geometrystair, materialstair);

        step.position.set(
            StepPos[i][0],
            StepPos[i][1],
            StepPos[i][2]
        );

        scene.add(step);
        window.stairs.push(step);

        const stairEdges = new THREE.EdgesGeometry(geometrystair);
        const stairLineMaterial = new THREE.LineBasicMaterial({ color: 0x000000 });
        const stairOutline = new THREE.LineSegments(stairEdges, stairLineMaterial);

        step.add(stairOutline);
    }

    const materialguide = new THREE.MeshBasicMaterial({ visible: false });
    const geometryguide = new THREE.BoxGeometry(0.3, 4, 0.6);

    window.wallGuides = [];

    for (let i = 0; i < stairs.length; i++) {
        const angle = i * (Math.PI / 12);

        const radialX = Math.cos(angle);
        const radialZ = Math.sin(angle);

        const guideOuter = new THREE.Mesh(geometryguide, materialguide);

        guideOuter.position.set(
            StepPos[i][0] + radialX * 0.9,
            StepPos[i][1],
            StepPos[i][2] + radialZ * 0.9
        );

        scene.add(guideOuter);
        window.wallGuides.push(guideOuter);

        const guideInner = new THREE.Mesh(geometryguide, materialguide);

        guideInner.position.set(
            StepPos[i][0] - radialX * 0.7,
            StepPos[i][1],
            StepPos[i][2] - radialZ * 0.7
        );

        scene.add(guideInner);
        window.wallGuides.push(guideInner);
    }

    const GeometrystairRail = new THREE.CylinderGeometry(0.2, 0.2, 7, 32);
    const MaterialstairRail = new THREE.MeshBasicMaterial({ color: "#86531d" });

    window.StairRail = new THREE.Mesh(GeometrystairRail, MaterialstairRail);

    StairRail.position.y = -6.5;
    StairRail.position.z = 4;
    StairRail.position.x = 4;

    scene.add(StairRail);

    // Light

    const lightDuck = new THREE.DirectionalLight(0xffffff, 3);
    lightDuck.position.set(0, -4, 4);     
    lightDuck.target.position.set(0, -7, 4);   
    scene.add(lightDuck);
    scene.add(lightDuck.target);              

    const gltfLoader = new window.GLTFLoader();

    gltfLoader.load(
        '/Javascript%20Files/3D%20Objects/Featherball.glb',
        (gltf) => {
            window.featherball = gltf.scene;

            featherball.position.set(0, -7, 4);
            featherball.scale.set(0.3, 0.3, 0.3);

            scene.add(featherball);

            window.featherballMixer = new window.THREE.AnimationMixer(featherball);

            gltf.animations.forEach((clip) => {
                window.featherballMixer.clipAction(clip).play();
            });

            console.log("Animations:", gltf.animations);
        },
        undefined,
        (error) => {
            console.error("FEATHERBALL FAILED", error);
        }
    );
    console.log("test");
    console.log("Test 2");
    console.log("Test 5");
}