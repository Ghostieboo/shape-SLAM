import * as THREE from 'three'
import gsap from 'gsap'
console.log(gsap)

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Object
const geometry1 = new THREE.BoxGeometry(1, 1, 1)
const material1 = new THREE.MeshBasicMaterial({ color: 0xff00ff })
const cube = new THREE.Mesh(geometry1, material1)
scene.add(cube)

// Object 2
const geometry2 = new THREE.CylinderGeometry(0.5, 0.5, 1.5, 12)
const material2 = new THREE.MeshBasicMaterial({ color: 0xff00ff})
const cylinder = new THREE.Mesh(geometry2, material2)
cylinder.position.x = -1
cylinder.position.z = 1
scene.add(cylinder)
   

//Text



// Sizes
const sizes = {
    width: 800,
    height: 600
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)


//Anim

//L
//let time = Date.now()

//const clock = new THREE.Clock()

const tl = gsap.timeline({repeat: -1})
tl.to(cube.position, {duration: 1, delay: 1, x: 2, y: 2, ease: 'circ'})
tl.to(cube.position, {duration: 1, delay: 0, x: 0, y: 0, ease: 'bounce'})


const tick = () => {
    //Time
    /*const currentTime = Date.now()
    const deltaTime = currentTime - time
    time = currentTime

    const elapsedTime = clock.getElapsedTime()

    console.log(elapsedTime)
    //Transformations
    mesh.position.y = Math.sin(elapsedTime)
    mesh.position.x = Math.cos(elapsedTime)
    camera.lookAt(mesh.position)
    
    */

    
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}


tick()
