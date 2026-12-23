window.loadAssets = function() {

    // FRONT WALL GEOMETRY
    const geometryst = new THREE.BoxGeometry(15, 7, 1, 32, 32).toNonIndexed();

    // LOAD YELLOW PLASTER TEXTURE
    const textureLoader = new THREE.TextureLoader();

    const wallTexture = textureLoader.load(
        'Javascript%20Files/2D%20Objects/WallTexture_1.png'
    );

    wallTexture.colorSpace = THREE.SRGBColorSpace;
    wallTexture.wrapS = THREE.RepeatWrapping;
    wallTexture.wrapT = THREE.RepeatWrapping;
    wallTexture.repeat.set(2, 2);

    // FRONT WALL MATERIAL
    const materialst = new THREE.MeshBasicMaterial({
        map: wallTexture
    });

    // SIDE WALL MATERIAL (ORIGINAL)
    const materialnd = new THREE.MeshBasicMaterial({
        color: "#7a6530"
    });

    // FRONT WALLS
    window.frontwall = new THREE.Mesh(geometryst, materialst);
    window.frontwall2 = new THREE.Mesh(geometryst, materialst);

    // SIDE WALL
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


    // STAIRS
    const geometrystair = new THREE.BoxGeometry(0.5, 0.5, 1.5);
    const materialstair = new THREE.MeshBasicMaterial({
        color: "#f77151"
    });


    // FLOOR
    const geometryfloor = new THREE.BoxGeometry(15, 1, 15).toNonIndexed();

    const materialfloor = new THREE.MeshBasicMaterial({
        color: "#8a7440"
    });

    window.floor1 = new THREE.Mesh(geometryfloor, materialfloor);

    floor1.position.y = -10;
    floor1.position.z = 0;
    scene.add(floor1);


    // CEILING HOLE
    const holeMinX = 1, holeMaxX = 7, holeMinZ = 1, holeMaxZ = 7;
    const floorMinX = -7.5, floorMaxX = 7.5, floorMinZ = -7.5, floorMaxZ = 7.5;

    const geometryceilLeft = new THREE.BoxGeometry(
        holeMinX - floorMinX,
        1,
        floorMaxZ - floorMinZ
    );

    window.ceilLeft = new THREE.Mesh(geometryceilLeft, materialfloor);

    ceilLeft.position.set(
        (floorMinX + holeMinX) / 2,
        -3.5,
        0
    );

    scene.add(ceilLeft);


    const geometryceilRight = new THREE.BoxGeometry(
        floorMaxX - holeMaxX,
        1,
        floorMaxZ - floorMinZ
    );

    window.ceilRight = new THREE.Mesh(geometryceilRight, materialfloor);

    ceilRight.position.set(
        (holeMaxX + floorMaxX) / 2,
        -3.5,
        0
    );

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


    // STAIR POSITIONS
    window.StepPos = [];

    for (let i = 0; i < 35; i++) {
        StepPos.push([
            4 + 1 * Math.cos(i * (Math.PI / 12)),
            -9.5 + i * 0.2,
            4 + 1 * Math.sin(i * (Math.PI / 12))
        ]);
    }


    // CREATE STAIRS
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

        const stairLineMaterial = new THREE.LineBasicMaterial({
            color: 0x000000
        });

        const stairOutline = new THREE.LineSegments(
            stairEdges,
            stairLineMaterial
        );

        step.add(stairOutline);
    }


    // INVISIBLE STAIR COLLISION GUIDES
    const materialguide = new THREE.MeshBasicMaterial({
        visible: false
    });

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


    // STAIR RAIL
    const GeometrystairRail = new THREE.CylinderGeometry(0.2, 0.2, 7, 32);

    const MaterialstairRail = new THREE.MeshBasicMaterial({
        color: "#86531d"
    });

    window.StairRail = new THREE.Mesh(
        GeometrystairRail,
        MaterialstairRail
    );

    StairRail.position.y = -6.5;
    StairRail.position.z = 4;
    StairRail.position.x = 4;

    scene.add(StairRail);


    console.log("test");
    console.log("Test 2");
    console.log("Test 5");
};
