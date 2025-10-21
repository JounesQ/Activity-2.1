import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Lights
 */
// AmbientLight - soft, omnidirectional lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
scene.add(ambientLight)

// DirectionalLight - simulating sunlight
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.3)
directionalLight.position.set(1, 0.25, 0)
scene.add(directionalLight)

// HemisphereLight - sky and ground lighting
const hemisphereLight = new THREE.HemisphereLight(0xff0000, 0x0000ff, 0.3)
scene.add(hemisphereLight)

// PointLight - omnidirectional point source
const pointLight = new THREE.PointLight(0xff9000, 0.5)
pointLight.position.set(1, -0.5, 1)
scene.add(pointLight)

// RectAreaLight - rectangular area light
const rectAreaLight = new THREE.RectAreaLight(0x4e00ff, 2, 1, 1)
rectAreaLight.position.set(-1.5, 0, 1.5)
rectAreaLight.lookAt(0, 0, 0)
scene.add(rectAreaLight)

// SpotLight - directional cone light
const spotLight = new THREE.SpotLight(0x78ff00, 0.5, 10, Math.PI * 0.1, 0.25, 1)
spotLight.position.set(0, 2, 3)
spotLight.target.position.set(-0.75, 0, 0)
scene.add(spotLight)
scene.add(spotLight.target)

/**
 * Objects
 */
// Material
const material = new THREE.MeshStandardMaterial()
material.roughness = 0.4

// Objects
const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 32, 32),
    material
)
sphere.position.x = - 1.5

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.75, 0.75),
    material
)

const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.2, 32, 64),
    material
)
torus.position.x = 1.5

const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 5),
    material
)
plane.rotation.x = - Math.PI * 0.5
plane.position.y = - 0.65

scene.add(sphere, cube, torus, plane)

/**
 * Light Helpers
 */
// HemisphereLightHelper
const hemisphereLightHelper = new THREE.HemisphereLightHelper(hemisphereLight, 0.2)
scene.add(hemisphereLightHelper)

// DirectionalLightHelper
const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight, 0.2)
scene.add(directionalLightHelper)

// PointLightHelper
const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.2)
scene.add(pointLightHelper)

// SpotLightHelper
const spotLightHelper = new THREE.SpotLightHelper(spotLight)
scene.add(spotLightHelper)

// RectAreaLightHelper
const rectAreaLightHelper = new RectAreaLightHelper(rectAreaLight)
scene.add(rectAreaLightHelper)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * GUI Controls
 */
// AmbientLight controls
const ambientLightFolder = gui.addFolder('Ambient Light')
ambientLightFolder.add(ambientLight, 'intensity').min(0).max(2).step(0.01)
ambientLightFolder.addColor(ambientLight, 'color')

// DirectionalLight controls
const directionalLightFolder = gui.addFolder('Directional Light')
directionalLightFolder.add(directionalLight, 'intensity').min(0).max(2).step(0.01)
directionalLightFolder.addColor(directionalLight, 'color')
directionalLightFolder.add(directionalLight.position, 'x').min(-5).max(5).step(0.01)
directionalLightFolder.add(directionalLight.position, 'y').min(-5).max(5).step(0.01)
directionalLightFolder.add(directionalLight.position, 'z').min(-5).max(5).step(0.01)

// HemisphereLight controls
const hemisphereLightFolder = gui.addFolder('Hemisphere Light')
hemisphereLightFolder.add(hemisphereLight, 'intensity').min(0).max(2).step(0.01)
hemisphereLightFolder.addColor(hemisphereLight, 'color')
hemisphereLightFolder.addColor(hemisphereLight, 'groundColor')

// PointLight controls
const pointLightFolder = gui.addFolder('Point Light')
pointLightFolder.add(pointLight, 'intensity').min(0).max(2).step(0.01)
pointLightFolder.addColor(pointLight, 'color')
pointLightFolder.add(pointLight.position, 'x').min(-5).max(5).step(0.01)
pointLightFolder.add(pointLight.position, 'y').min(-5).max(5).step(0.01)
pointLightFolder.add(pointLight.position, 'z').min(-5).max(5).step(0.01)

// RectAreaLight controls
const rectAreaLightFolder = gui.addFolder('Rect Area Light')
rectAreaLightFolder.add(rectAreaLight, 'intensity').min(0).max(5).step(0.01)
rectAreaLightFolder.addColor(rectAreaLight, 'color')
rectAreaLightFolder.add(rectAreaLight.position, 'x').min(-5).max(5).step(0.01)
rectAreaLightFolder.add(rectAreaLight.position, 'y').min(-5).max(5).step(0.01)
rectAreaLightFolder.add(rectAreaLight.position, 'z').min(-5).max(5).step(0.01)

// SpotLight controls
const spotLightFolder = gui.addFolder('Spot Light')
spotLightFolder.add(spotLight, 'intensity').min(0).max(2).step(0.01)
spotLightFolder.addColor(spotLight, 'color')
spotLightFolder.add(spotLight.position, 'x').min(-5).max(5).step(0.01)
spotLightFolder.add(spotLight.position, 'y').min(-5).max(5).step(0.01)
spotLightFolder.add(spotLight.position, 'z').min(-5).max(5).step(0.01)
spotLightFolder.add(spotLight.target.position, 'x').min(-5).max(5).step(0.01)
spotLightFolder.add(spotLight.target.position, 'y').min(-5).max(5).step(0.01)
spotLightFolder.add(spotLight.target.position, 'z').min(-5).max(5).step(0.01)

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update objects
    sphere.rotation.y = 0.1 * elapsedTime
    cube.rotation.y = 0.1 * elapsedTime
    torus.rotation.y = 0.1 * elapsedTime

    sphere.rotation.x = 0.15 * elapsedTime
    cube.rotation.x = 0.15 * elapsedTime
    torus.rotation.x = 0.15 * elapsedTime

    // Update light helpers
    directionalLightHelper.update()
    pointLightHelper.update()
    spotLightHelper.update()

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()