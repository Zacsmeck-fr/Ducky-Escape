window.checkCollision = function() {

    // floor catch
    if (yawObject.position.y <= -8 &&
        yawObject.position.x >= floor1.position.x - 8 &&
        yawObject.position.x <= floor1.position.x + 8 &&
        yawObject.position.z >= floor1.position.z - 8 &&
        yawObject.position.z <= floor1.position.z + 8 &&
        yawObject.position.y >= floor1.position.y - 2 &&
        yawObject.position.y <= floor1.position.y + 2) {
        yawObject.position.y = -8;
        velocityY = 0;
    }

    // wall blocks
    if (yawObject.position.z >= frontwall.position.z - 0.6 &&
        yawObject.position.z <= frontwall.position.z + 0.6 &&
        yawObject.position.x >= frontwall.position.x - 7.5 &&
        yawObject.position.x <= frontwall.position.x + 7.5 &&
        yawObject.position.y >= frontwall.position.y - 7.5 &&
        yawObject.position.y <= frontwall.position.y + 7.5) {
        
        if (yawObject.position.z <=  frontwall.position.z + 0.6 && yawObject.position.z >= frontwall.position.z) {
            yawObject.position.z = frontwall.position.z + 0.61;
        }
        else if (yawObject.position.z <= 0) {
            yawObject.position.z = frontwall.position.z - 0.61;
            
        }
        else {
            yawObject.position.z = yawObject.position.z;
        }

    }

    if (yawObject.position.z >= sideWall.position.z - 7.5 &&
        yawObject.position.z <= sideWall.position.z + 7.5 &&
        yawObject.position.x >= sideWall.position.x - 0.52 &&
        yawObject.position.x <= sideWall.position.x + 0.52 &&
        yawObject.position.y >= sideWall.position.y - 7.0 &&
        yawObject.position.y <= sideWall.position.y + 7.0) {
        if (yawObject.position.x >= sideWall.position.x) {
            yawObject.position.x = sideWall.position.x + 0.52;
        }
        else {
            yawObject.position.x = sideWall.position.x - 0.52;
        }
    }
    
    if (yawObject.position.z >= sideWall2.position.z - 7.5 &&
        yawObject.position.z <= sideWall2.position.z + 7.5 &&
        yawObject.position.x >= sideWall2.position.x - 0.52 &&
        yawObject.position.x <= sideWall2.position.x + 0.52 &&
        yawObject.position.y >= sideWall2.position.y - 7.0 &&
        yawObject.position.y <= sideWall2.position.y + 7.0) {
        if (yawObject.position.x >= sideWall2.position.x) {
            yawObject.position.x = sideWall2.position.x + 0.52;
        }
        else {
            yawObject.position.x = sideWall2.position.x - 0.52;
        }
    }

    // ceiling left, top
    if (yawObject.position.x >= ceilLeft.position.x - 4.5 &&
        yawObject.position.x <= ceilLeft.position.x + 4.5 &&
        yawObject.position.z >= ceilLeft.position.z - 7.5 &&
        yawObject.position.z <= ceilLeft.position.z + 7.5 &&
        yawObject.position.y >= ceilLeft.position.y + 0.2 &&
        yawObject.position.y <= ceilLeft.position.y + 2.5 &&
        velocityY <= 0) {
        yawObject.position.y = ceilLeft.position.y + 2.5;
        velocityY = 0;
    }

    // ceiling left, underside
    if (yawObject.position.x >= ceilLeft.position.x - 4.5 &&
        yawObject.position.x <= ceilLeft.position.x + 4.5 &&
        yawObject.position.z >= ceilLeft.position.z - 7.5 &&
        yawObject.position.z <= ceilLeft.position.z + 7.5 &&
        yawObject.position.y >= ceilLeft.position.y - 0.5 &&
        yawObject.position.y <= ceilLeft.position.y + 0.5 &&
        velocityY > 0) {
        yawObject.position.y = ceilLeft.position.y - 0.5;
        velocityY = 0;
    }

    // ceiling left, sides
    if (yawObject.position.y >= ceilLeft.position.y - 0.5 &&
        yawObject.position.y <= ceilLeft.position.y + 0.5 &&
        yawObject.position.x >= ceilLeft.position.x - 4.5 &&
        yawObject.position.x <= ceilLeft.position.x + 4.5 &&
        yawObject.position.z >= ceilLeft.position.z - 7.5 &&
        yawObject.position.z <= ceilLeft.position.z + 7.5) {

        if (Math.abs(yawObject.position.z - ceilLeft.position.z) > Math.abs(yawObject.position.x - ceilLeft.position.x)) {
            if (yawObject.position.z > ceilLeft.position.z) {
                yawObject.position.z = ceilLeft.position.z + 7.5;
            } else {
                yawObject.position.z = ceilLeft.position.z - 7.5;
            }
        } else {
            if (yawObject.position.x > ceilLeft.position.x) {
                yawObject.position.x = ceilLeft.position.x + 4.25;
            } else {
                yawObject.position.x = ceilLeft.position.x - 4.25;
            }
        }
    }

    // ceiling right, top
    if (yawObject.position.x >= ceilRight.position.x - 0.5 &&
        yawObject.position.x <= ceilRight.position.x + 0.5 &&
        yawObject.position.z >= ceilRight.position.z - 7.5 &&
        yawObject.position.z <= ceilRight.position.z + 7.5 &&
        yawObject.position.y >= ceilRight.position.y + 0.2 &&
        yawObject.position.y <= ceilRight.position.y + 2.75 &&
        velocityY <= 0) {
        yawObject.position.y = ceilRight.position.y + 2.75;
        velocityY = 0;
    }

    // ceiling right, underside
    if (yawObject.position.x >= ceilRight.position.x - 0.5 &&
        yawObject.position.x <= ceilRight.position.x + 0.5 &&
        yawObject.position.z >= ceilRight.position.z - 7.5 &&
        yawObject.position.z <= ceilRight.position.z + 7.5 &&
        yawObject.position.y >= ceilRight.position.y - 0.5 &&
        yawObject.position.y <= ceilRight.position.y + 0.5 &&
        velocityY > 0) {
        yawObject.position.y = ceilRight.position.y - 0.5;
        velocityY = 0;
    }

    // ceiling right, sides
    if (yawObject.position.y >= ceilRight.position.y - 0.5 &&
        yawObject.position.y <= ceilRight.position.y + 0.5 &&
        yawObject.position.x >= ceilRight.position.x - 0.5 &&
        yawObject.position.x <= ceilRight.position.x + 0.5 &&
        yawObject.position.z >= ceilRight.position.z - 7.5 &&
        yawObject.position.z <= ceilRight.position.z + 7.5) {

        if (Math.abs(yawObject.position.z - ceilRight.position.z) > Math.abs(yawObject.position.x - ceilRight.position.x)) {
            if (yawObject.position.z > ceilRight.position.z) {
                yawObject.position.z = ceilRight.position.z + 7.5;
            } else {
                yawObject.position.z = ceilRight.position.z - 7.5;
            }
        } else {
            if (yawObject.position.x > ceilRight.position.x) {
                yawObject.position.x = ceilRight.position.x + 0.25;
            } else {
                yawObject.position.x = ceilRight.position.x - 0.25;
            }
        }
    }

    // ceiling back, top
    if (yawObject.position.x >= ceilBack.position.x - 3.25 &&
        yawObject.position.x <= ceilBack.position.x + 3.25 &&
        yawObject.position.z >= ceilBack.position.z - 4.25 &&
        yawObject.position.z <= ceilBack.position.z + 4.25 &&
        yawObject.position.y >= ceilBack.position.y + 0.2 &&
        yawObject.position.y <= ceilBack.position.y + 2.75 &&
        velocityY <= 0) {
        yawObject.position.y = ceilBack.position.y + 2.75;
        velocityY = 0;
    }

    // ceiling back, underside
    if (yawObject.position.x >= ceilBack.position.x - 3.25 &&
        yawObject.position.x <= ceilBack.position.x + 3.25 &&
        yawObject.position.z >= ceilBack.position.z - 4.25 &&
        yawObject.position.z <= ceilBack.position.z + 4.25 &&
        yawObject.position.y >= ceilBack.position.y - 0.5 &&
        yawObject.position.y <= ceilBack.position.y + 0.5 &&
        velocityY > 0) {
        yawObject.position.y = ceilBack.position.y - 0.5;
        velocityY = 0;
    }

    // ceiling back, sides
    if (yawObject.position.y >= ceilBack.position.y - 0.5 &&
        yawObject.position.y <= ceilBack.position.y + 0.5 &&
        yawObject.position.x >= ceilBack.position.x - 3.25 &&
        yawObject.position.x <= ceilBack.position.x + 3.25 &&
        yawObject.position.z >= ceilBack.position.z - 4.25 &&
        yawObject.position.z <= ceilBack.position.z + 4.25) {

        if (Math.abs(yawObject.position.z - ceilBack.position.z) > Math.abs(yawObject.position.x - ceilBack.position.x)) {
            if (yawObject.position.z > ceilBack.position.z) {
                yawObject.position.z = ceilBack.position.z + 4.25;
            } else {
                yawObject.position.z = ceilBack.position.z - 4.25;
            }
        } else {
            if (yawObject.position.x > ceilBack.position.x) {
                yawObject.position.x = ceilBack.position.x + 3;
            } else {
                yawObject.position.x = ceilBack.position.x - 3;
            }
        }
    }

    // ceiling front, top
    if (yawObject.position.x >= ceilFront.position.x - 3.25 &&
        yawObject.position.x <= ceilFront.position.x + 3.25 &&
        yawObject.position.z >= ceilFront.position.z - 0.25 &&
        yawObject.position.z <= ceilFront.position.z + 0.25 &&
        yawObject.position.y >= ceilFront.position.y + 0.2 &&
        yawObject.position.y <= ceilFront.position.y + 2.75 &&
        velocityY <= 0) {
        yawObject.position.y = ceilFront.position.y + 2.75;
        velocityY = 0;
    }

    // ceiling front, underside
    if (yawObject.position.x >= ceilFront.position.x - 3.25 &&
        yawObject.position.x <= ceilFront.position.x + 3.25 &&
        yawObject.position.z >= ceilFront.position.z - 0.25 &&
        yawObject.position.z <= ceilFront.position.z + 0.25 &&
        yawObject.position.y >= ceilFront.position.y - 0.5 &&
        yawObject.position.y <= ceilFront.position.y + 0.5 &&
        velocityY > 0) {
        yawObject.position.y = ceilFront.position.y - 0.5;
        velocityY = 0;
    }

    // ceiling front, sides
    if (yawObject.position.y >= ceilFront.position.y - 0.5 &&
        yawObject.position.y <= ceilFront.position.y + 0.5 &&
        yawObject.position.x >= ceilFront.position.x - 3.25 &&
        yawObject.position.x <= ceilFront.position.x + 3.25 &&
        yawObject.position.z >= ceilFront.position.z - 0.25 &&
        yawObject.position.z <= ceilFront.position.z + 0.25) {

        if (Math.abs(yawObject.position.z - ceilFront.position.z) > Math.abs(yawObject.position.x - ceilFront.position.x)) {
            if (yawObject.position.z > ceilFront.position.z) {
                yawObject.position.z = ceilFront.position.z + 0.25;
            } else {
                yawObject.position.z = ceilFront.position.z - 0.25;
            }
        } else {
            if (yawObject.position.x > ceilFront.position.x) {
                yawObject.position.x = ceilFront.position.x + 3;
            } else {
                yawObject.position.x = ceilFront.position.x - 3;
            }
        }
    }

    // stairs catch, every step you overlap is checked, lowest step first
    // feet are 1.5 under the eyes (same as the floor) so stepping onto a stair never pops the camera
    for (let i = 0; i < stairs.length; i++) {

        // where you are on this step: localX across it, localZ along it (follows the step if it is turned)
        const sinR = Math.sin(stairs[i].rotation.y);
        const cosR = Math.cos(stairs[i].rotation.y);
        const dx = yawObject.position.x - stairs[i].position.x;
        const dz = yawObject.position.z - stairs[i].position.z;
        let localX = dx * cosR - dz * sinR;
        let localZ = dx * sinR + dz * cosR;

        // not near this step, skip
        if (localX < -0.25 || localX > 0.25 ||
            localZ < -0.75 || localZ > 0.75 ||
            yawObject.position.y <= stairs[i].position.y - 0.25 ||
            yawObject.position.y - 1.5 >= stairs[i].position.y + 0.3) {
            continue;
        }

        // top, landing on it or stepping up a small ledge (feet at most 0.45 under the top)
        if (velocityY <= 0 &&
            stairs[i].position.y + 0.25 - (yawObject.position.y - 1.5) <= 0.45) {
            yawObject.position.y = stairs[i].position.y + 1.75;
            velocityY = 0;
        }

        // underside
        else if (velocityY > 0 &&
            yawObject.position.y <= stairs[i].position.y - 0.25) {
            yawObject.position.y = stairs[i].position.y - 0.26;
            velocityY = -0.01;
        }

        // sides, push out the nearest face
        else {
            const toMinX = localX + 0.25;
            const toMaxX = 0.25 - localX;
            const toMinZ = localZ + 0.75;
            const toMaxZ = 0.75 - localZ;
            const nearest = Math.min(toMinX, toMaxX, toMinZ, toMaxZ);

            if (nearest === toMinX) {
                localX = -0.25;
            } else if (nearest === toMaxX) {
                localX = 0.25;
            } else if (nearest === toMinZ) {
                localZ = -0.75;
            } else {
                localZ = 0.75;
            }

            yawObject.position.x = stairs[i].position.x + localX * cosR + localZ * sinR;
            yawObject.position.z = stairs[i].position.z - localX * sinR + localZ * cosR;
        }
    }

    // guides catch
    // a few passes, pushing out of one post can leave you inside the next
    for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < wallGuides.length; i++) {

            // not near this guide, skip
            if (yawObject.position.x < wallGuides[i].position.x - 0.3 ||
                yawObject.position.x > wallGuides[i].position.x + 0.3 ||
                yawObject.position.z < wallGuides[i].position.z - 0.3 ||
                yawObject.position.z > wallGuides[i].position.z + 0.3 ||
                yawObject.position.y <= wallGuides[i].position.y - 2 ||
                yawObject.position.y - 1.5 >= wallGuides[i].position.y + 2) {
                continue;
            }

            // push out, nearest face
            const toMinX = yawObject.position.x - (wallGuides[i].position.x - 0.3);
            const toMaxX = (wallGuides[i].position.x + 0.3) - yawObject.position.x;
            const toMinZ = yawObject.position.z - (wallGuides[i].position.z - 0.3);
            const toMaxZ = (wallGuides[i].position.z + 0.3) - yawObject.position.z;
            const nearest = Math.min(toMinX, toMaxX, toMinZ, toMaxZ);

            if (nearest === toMinX) {
                yawObject.position.x = wallGuides[i].position.x - 0.3;
            } else if (nearest === toMaxX) {
                yawObject.position.x = wallGuides[i].position.x + 0.3;
            } else if (nearest === toMinZ) {
                yawObject.position.z = wallGuides[i].position.z - 0.3;
            } else {
                yawObject.position.z = wallGuides[i].position.z + 0.3;
            }
        }
    }

    // stair rail catch
    const railDistX = yawObject.position.x - StairRail.position.x;
    const railDistZ = yawObject.position.z - StairRail.position.z;
    const railDist = Math.sqrt(railDistX * railDistX + railDistZ * railDistZ);

    if (railDist <= 0.5 &&
        yawObject.position.y >= StairRail.position.y - 3.5 &&
        yawObject.position.y <= StairRail.position.y + 3.5) {

        const pushRatio = 0.5 / railDist;
        yawObject.position.x = StairRail.position.x + railDistX * pushRatio;
        yawObject.position.z = StairRail.position.z + railDistZ * pushRatio;
    }
}
