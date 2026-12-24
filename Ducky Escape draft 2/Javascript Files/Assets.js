window.loadAssets = function() {
    
    const geometryst = new THREE.BoxGeometry(15, 7, 1, 32, 32).toNonIndexed();
    const frontwallcolor1 = new THREE.Color("#7a6530");
    const frontwallcolor2 = new THREE.Color("#efac48");
    const textureLoader = new THREE.TextureLoader();
    const wallTexture = textureLoader.load('Javascript%20Files/2D%20Objects/WallTexture_1.png');
    wallTexture.colorSpace = THREE.SRGBColorSpace;
    wallTexture.wrapS = THREE.RepeatWrapping;
    wallTexture.wrapT = THREE.RepeatWrapping;
    wallTexture.repeat.set(2, 2);
    const wallTexture_2 = textureLoader.load('Javascript%20Files/2D%20Objects/WallTexture_2.png');
    wallTexture_2.colorSpace = THREE.SRGBColorSpace;
    wallTexture_2.wrapS = THREE.RepeatWrapping;
    wallTexture_2.wrapT = THREE.RepeatWrapping;
    wallTexture_2.repeat.set(0.98,0.98);
    const materialst = new THREE.MeshStandardMaterial({ map: wallTexture, color: "#b0a090" });    
    const materialnd = new THREE.MeshStandardMaterial({ map: wallTexture, color: "#b0a090"});
    const materialrd = new THREE.MeshStandardMaterial({ map: wallTexture_2, color: "#b0a090"});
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
    const geometryrd = new THREE.BoxGeometry(15, 14, 1, 32, 32);
    const materialstair = new THREE.MeshStandardMaterial({ color: "#f77151" });

    window.frontwall = new THREE.Mesh(geometryst, materialst);
    window.frontwall2 = new THREE.Mesh(geometryst, materialst);
    window.backwall = new THREE.Mesh(geometryrd, materialrd);

    const geometrynd = new THREE.BoxGeometry(1, 14, 15);
    window.sideWall = new THREE.Mesh(geometrynd, materialnd);
    window.sideWall2 = new THREE.Mesh(geometrynd, materialnd);
    
    frontwall.position.y = -6.5;
    frontwall.position.z = 0;
    scene.add(frontwall);

    frontwall2.position.y = 0.5;
    frontwall2.position.z = 0;
    scene.add(frontwall2);

    sideWall.position.x = -8;
    sideWall.position.y = -2.5;
    scene.add(sideWall); 

    sideWall2.position.x = 7.5;
    sideWall2.position.y = -2.5;
    scene.add(sideWall2);

    backwall.position.y = -3;
    backwall.position.z = 8;
    scene.add(backwall);

    const geometryfloor = new THREE.BoxGeometry(15, 1, 15).toNonIndexed();
    const floorTexture = textureLoader.load('Javascript%20Files/2D%20Objects/CeilingTexture_1.png');
    floorTexture.colorSpace = THREE.SRGBColorSpace;
    floorTexture.wrapS = THREE.RepeatWrapping;
    floorTexture.wrapT = THREE.RepeatWrapping;
    floorTexture.repeat.set(1, 1);
    const materialfloor = new THREE.MeshStandardMaterial({ map: floorTexture, color: "#b0a090" });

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

        step.rotation.y = Math.PI / 2 - i * (Math.PI / 12);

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

    for (let i = 0; i < (stairs.length - 50); i++) {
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
    const MaterialstairRail = new THREE.MeshStandardMaterial({ color: "#86531d" });

    window.StairRail = new THREE.Mesh(GeometrystairRail, MaterialstairRail);

    StairRail.position.y = -6.5;
    StairRail.position.z = 4;
    StairRail.position.x = 4;

    scene.add(StairRail);

    window.cornerlight_1 = new THREE.SpotLight(0xffd9a0, 12, 10, Math.PI / 2, 0.6);
    cornerlight_1.position.set(6.6, -4, 0.7);
    cornerlight_1.target.position.set(5.5, -8, 3);
    scene.add(cornerlight_1);
    scene.add(cornerlight_1.target);
    
    window.cornerlight_2 = new THREE.SpotLight(0xffd9a0, 12, 10, Math.PI / 2, 0.6);
    cornerlight_2.position.set(-6.6, -4, 0.7);
    cornerlight_2.target.position.set(-5.5, -8, 3);
    scene.add(cornerlight_2);
    scene.add(cornerlight_2.target);

    window.cornerlight_3 = new THREE.SpotLight(0xffd9a0, 12, 10, Math.PI / 2, 0.6);
    cornerlight_3.position.set(-6.6, -4, 7.37);
    cornerlight_3.target.position.set(-5.5, -8, 4.7);
    scene.add(cornerlight_3);
    scene.add(cornerlight_3.target);

    console.log("test");
    console.log("Test 2");
    console.log("Test 5");
    console.log("Test 10");
}
