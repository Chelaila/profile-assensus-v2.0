'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import ControlPanel from './ControlPanel';
import FullscreenButton from './FullscreenButton';

interface Props {
  className?: string;
}

const InvisalignViewer: React.FC<Props> = ({ className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showSuperior, setShowSuperior] = useState(true);
  const [showInferior, setShowInferior] = useState(true);
  const [showPanel, setShowPanel] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Guardar estilos originales para restaurar al salir de fullscreen
  const originalStyles = useRef<{ [key: string]: string }>({});
  const originalCanvasStyles = useRef<{ [key: string]: string }>({});

  // Referencias a los modelos para controlar su visibilidad
  const meshSupRef = useRef<THREE.Mesh | null>(null);
  const meshInfRef = useRef<THREE.Mesh | null>(null);

  // Referencias a las luces para controlar su posición
  const directionalLightRef = useRef<THREE.DirectionalLight | null>(null);
  const fillLightRef = useRef<THREE.DirectionalLight | null>(null);

  // Estados para la posición de la luz direccional
  const [lightX, setLightX] = useState(2.5);
  const [lightY, setLightY] = useState(2.5);
  const [lightZ, setLightZ] = useState(2.5);

  // Bandera para evitar múltiples inicializaciones
  const isInitialized = useRef(false);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Evitar múltiples inicializaciones
    if (isInitialized.current) {
      return;
    }

    // Limpiar solo elementos de Three.js del contenedor, no los componentes de React
    if (containerRef.current) {
      const container = containerRef.current;
      const canvasElements = container.querySelectorAll('canvas');
      canvasElements.forEach(canvas => {
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      });
    }

    // Dimensiones
    const width = containerRef.current.offsetWidth || 400;
    const height = containerRef.current.offsetHeight || 600;

    // Escena
    const scene = new THREE.Scene();
    
    // Fondo minimalista estilo Apple
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const context = canvas.getContext('2d');
    
    if (context) {
      // Gradiente lineal sutil estilo Apple
      const gradient = context.createLinearGradient(0, 0, 0, 1024);
      gradient.addColorStop(0, '#f5f5f7');      // Blanco suave (más oscuro)
      gradient.addColorStop(0.3, '#e8e8ed');    // Gris muy claro (más oscuro)
      gradient.addColorStop(0.7, '#d1d1d6');    // Gris claro (más oscuro)
      gradient.addColorStop(1, '#c7c7cc');      // Gris medio (más oscuro)
      
      context.fillStyle = gradient;
      context.fillRect(0, 0, 1024, 1024);
      
      // Crear textura del gradiente
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      
      // Aplicar como fondo de la escena
      scene.background = texture;
    }
    sceneRef.current = scene;

    // Cámara
    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 1000);
    camera.position.set(0, 10, isMobile() ? 240 : 200);

    // Renderizador
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setClearColor(0xf5f5f7, 1); // Color consistente con el nuevo fondo
    renderer.domElement.style.borderRadius = '16px';
    renderer.domElement.style.boxShadow = '0 4px 24px rgba(0,0,0,0.18)';
    renderer.domElement.style.position = 'relative';
    renderer.domElement.style.zIndex = '1';
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    // Controles de órbita
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = isMobile() ? 20 : 30;
    controls.maxDistance = isMobile() ? 160 : 200;
    controls.enablePan = true;
    controls.screenSpacePanning = true;
    controls.target.set(0, 0, 0);
    controls.update();
    controlsRef.current = controls;

    // Luces con temperatura balanceada
    let ambientLight = new THREE.AmbientLight(0xf5f5f5, 1.2); // Luz ambiental aumentada
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xfafafa, 4.5); // Luz direccional aumentada
    directionalLight.position.set(2.5, 2.5, 2.5);
    directionalLight.castShadow = false;
    scene.add(directionalLight);
    
    // Asignar referencia para controlar posición
    directionalLightRef.current = directionalLight;

    const fillLight = new THREE.DirectionalLight(0xb0c4de, 0.8); // Luz de relleno aumentada
    fillLight.position.set(-2, -2, 2);
    scene.add(fillLight);
    
    // Asignar referencia para controlar posición
    fillLightRef.current = fillLight;

    // Cargar los dos archivos .ply
    const loader = new PLYLoader();

    // Materiales base con color balanceado
    const materialSup = new THREE.MeshPhysicalMaterial({
      color: 0x8f8f8f, // Color balanceado, ni muy frío ni muy cálido
      metalness: 0.05,
      roughness: 0.2,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2,
      reflectivity: 0.4,
      transmission: 0.03,
      ior: 1.4,
      thickness: 0.1,
      sheen: 0.1,
      sheenColor: new THREE.Color(0x8f8f8f), // Color sheen balanceado
      sheenRoughness: 0.3
    });

    const materialInf = new THREE.MeshPhysicalMaterial({
      color: 0x8f8f8f, // Color balanceado, ni muy frío ni muy cálido
      metalness: 0.05,
      roughness: 0.2,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2,
      reflectivity: 0.4,
      transmission: 0.03,
      ior: 1.4,
      thickness: 0.1,
      sheen: 0.1,
      sheenColor: new THREE.Color(0x8f8f8f), // Color sheen balanceado
      sheenRoughness: 0.3
    });

    let meshSup: THREE.Mesh | null = null;
    let meshInf: THREE.Mesh | null = null;

    // Cargar modelos
    loader.load('/assets/3d/superior.ply', function (geometry: THREE.BufferGeometry) {
      geometry.computeVertexNormals();
      let mat: THREE.Material;
      if (geometry.hasAttribute('color')) {
        mat = new THREE.MeshPhysicalMaterial({
          vertexColors: true,
          metalness: 0.03,
          roughness: 0.25,
          clearcoat: 0.35,
          clearcoatRoughness: 0.15,
          reflectivity: 0.35,
          transmission: 0.02,
          ior: 1.42,
          thickness: 0.12,
          sheen: 0.08,
          sheenColor: new THREE.Color(0xffffff),
          sheenRoughness: 0.3
        });
      } else {
        mat = materialSup;
      }
      meshSup = new THREE.Mesh(geometry, mat);
      meshSup.rotation.x = -Math.PI / 2;
      meshSup.castShadow = false;
      meshSup.receiveShadow = false;
      scene.add(meshSup);
      
      // Asignar referencia para controlar visibilidad
      meshSupRef.current = meshSup;
      
      handleFullscreenScale();
    });

    loader.load('/assets/3d/inferior.ply', function (geometry: THREE.BufferGeometry) {
      geometry.computeVertexNormals();
      let mat: THREE.Material;
      if (geometry.hasAttribute('color')) {
        mat = new THREE.MeshPhysicalMaterial({
          vertexColors: true,
          metalness: 0.03,
          roughness: 0.25,
          clearcoat: 0.35,
          clearcoatRoughness: 0.15,
          reflectivity: 0.35,
          transmission: 0.02,
          ior: 1.42,
          thickness: 0.12,
          sheen: 0.08,
          sheenColor: new THREE.Color(0xffffff),
          sheenRoughness: 0.3
        });
      } else {
        mat = materialInf;
      }
      meshInf = new THREE.Mesh(geometry, mat);
      meshInf.rotation.x = -Math.PI / 2;
      meshInf.castShadow = false;
      meshInf.receiveShadow = false;
      scene.add(meshInf);
      
      // Asignar referencia para controlar visibilidad
      meshInfRef.current = meshInf;
      
      handleFullscreenScale();
    });

    // Detectar si es móvil
    function isMobile(): boolean {
      return window.innerWidth < 768 || /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
    }

    // Guardar estilos originales
    if (containerRef.current && Object.keys(originalStyles.current).length === 0) {
      const containerStyle = containerRef.current.style;
      originalStyles.current = {
        position: containerStyle.position || 'relative',
        top: containerStyle.top || '',
        left: containerStyle.left || '',
        width: containerStyle.width || '100%',
        height: containerStyle.height || '',
        zIndex: containerStyle.zIndex || '',
        backgroundColor: containerStyle.backgroundColor || '',
      };

      const canvasStyle = renderer.domElement.style;
      originalCanvasStyles.current = {
        position: canvasStyle.position || 'relative',
        width: canvasStyle.width || '',
        height: canvasStyle.height || '',
        top: canvasStyle.top || '',
        left: canvasStyle.left || '',
        borderRadius: canvasStyle.borderRadius || '16px',
        zIndex: canvasStyle.zIndex || '1',
      };
    }

    // Manejar cambios de pantalla completa
    function handleFullscreenChange(): void {
      if (!containerRef.current) return;
      const isFs = document.fullscreenElement === containerRef.current;
      setIsFullscreen(isFs);
      
      if (isFs) {
        // Entrar en fullscreen
        containerRef.current.style.position = 'fixed';
        containerRef.current.style.top = '0';
        containerRef.current.style.left = '0';
        containerRef.current.style.width = '100vw';
        containerRef.current.style.height = '100vh';
        containerRef.current.style.zIndex = '9999';
        containerRef.current.style.backgroundColor = '#f8f9fa';
        
        if (renderer && renderer.domElement) {
          renderer.domElement.style.width = '100%';
          renderer.domElement.style.height = '100%';
          renderer.domElement.style.position = 'absolute';
          renderer.domElement.style.top = '0';
          renderer.domElement.style.left = '0';
          renderer.domElement.style.borderRadius = '0';
          renderer.domElement.style.zIndex = '1';
        }
      } else {
        // Restaurar estilos originales
        const containerStyle = containerRef.current.style;
        const orig = originalStyles.current;
        containerStyle.position = orig.position;
        containerStyle.top = orig.top;
        containerStyle.left = orig.left;
        containerStyle.width = orig.width;
        containerStyle.height = orig.height;
        containerStyle.zIndex = orig.zIndex;
        containerStyle.backgroundColor = orig.backgroundColor;
        
        if (renderer && renderer.domElement) {
          const canvasOrig = originalCanvasStyles.current;
          renderer.domElement.style.position = canvasOrig.position;
          renderer.domElement.style.width = canvasOrig.width;
          renderer.domElement.style.height = canvasOrig.height;
          renderer.domElement.style.top = canvasOrig.top;
          renderer.domElement.style.left = canvasOrig.left;
          renderer.domElement.style.borderRadius = canvasOrig.borderRadius;
          renderer.domElement.style.zIndex = canvasOrig.zIndex;
        }
      }

      // Redimensionar después de que los estilos se apliquen
      requestAnimationFrame(() => {
        if (containerRef.current) {
          const isFs = document.fullscreenElement === containerRef.current;
          const width = isFs ? window.innerWidth : containerRef.current.clientWidth;
          const height = isFs ? window.innerHeight : containerRef.current.clientHeight;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        }
      });
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    // Manejar redimensionamiento
    function resizeRenderer(): void {
      if (!containerRef.current) return;
      const isFs = document.fullscreenElement === containerRef.current;
      const width = isFs ? window.innerWidth : containerRef.current.clientWidth;
      const height = isFs ? window.innerHeight : containerRef.current.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange', 'resize'].forEach(event => {
      document.addEventListener(event, resizeRenderer);
      window.addEventListener(event, resizeRenderer);
    });

    // Ajustar escala de los modelos en móvil
    function handleFullscreenScale(): void {
      if (!containerRef.current) return;
      const isFs = document.fullscreenElement === containerRef.current;
      if (meshSup && meshInf) {
        if (isMobile()) {
          const scale = isFs ? 0.8 : 0.6;
          meshSup.scale.set(scale, scale, scale);
          meshInf.scale.set(scale, scale, scale);
        } else {
          meshSup.scale.set(1, 1, 1);
          meshInf.scale.set(1, 1, 1);
        }
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenScale);
    document.addEventListener('webkitfullscreenchange', handleFullscreenScale);
    document.addEventListener('mozfullscreenchange', handleFullscreenScale);
    document.addEventListener('MSFullscreenChange', handleFullscreenScale);

    // Animación
    function animate(): void {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    // Marcar como inicializado
    isInitialized.current = true;

    // Limpieza
    return () => {
      // Marcar como no inicializado
      isInitialized.current = false;
      
      // Limpiar event listeners
      window.removeEventListener('resize', resizeRenderer);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
      document.removeEventListener('fullscreenchange', handleFullscreenScale);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenScale);
      document.removeEventListener('mozfullscreenchange', handleFullscreenScale);
      document.removeEventListener('MSFullscreenChange', handleFullscreenScale);
      
      // Limpiar controles
      if (controlsRef.current) {
        controlsRef.current.dispose();
        controlsRef.current = null;
      }
      
      // Limpiar renderer
      if (rendererRef.current) {
        if (containerRef.current && rendererRef.current.domElement.parentNode === containerRef.current) {
          containerRef.current.removeChild(rendererRef.current.domElement);
        }
        rendererRef.current.dispose();
        rendererRef.current = null;
      }
      
      // Limpiar escena
      if (sceneRef.current) {
        sceneRef.current.clear();
        sceneRef.current = null;
      }
      
      // Limpiar referencias
      meshSupRef.current = null;
      meshInfRef.current = null;
      directionalLightRef.current = null;
      fillLightRef.current = null;
    };
  }, []);

  // Mostrar/ocultar modelos
  useEffect(() => {
    // Actualizar visibilidad del modelo superior
    if (meshSupRef.current) {
      meshSupRef.current.visible = showSuperior;
    }
    
    // Actualizar visibilidad del modelo inferior
    if (meshInfRef.current) {
      meshInfRef.current.visible = showInferior;
    }
  }, [showSuperior, showInferior]);

  // Actualizar posición de la luz direccional
  useEffect(() => {
    if (directionalLightRef.current) {
      directionalLightRef.current.position.set(lightX, lightY, lightZ);
    }
  }, [lightX, lightY, lightZ]);

  const handleToggleSuperior = () => {
    setShowSuperior(!showSuperior);
  };

  const handleToggleInferior = () => {
    setShowInferior(!showInferior);
  };

  const handleLightXChange = (value: number) => {
    setLightX(value);
  };

  const handleLightYChange = (value: number) => {
    setLightY(value);
  };

  const handleLightZChange = (value: number) => {
    setLightZ(value);
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      } else if ((containerRef.current as any).webkitRequestFullscreen) {
        (containerRef.current as any).webkitRequestFullscreen();
      } else if ((containerRef.current as any).msRequestFullscreen) {
        (containerRef.current as any).msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      } else if ((document as any).msExitFullscreen) {
        (document as any).msExitFullscreen();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={className}
      id="invisalign-3d-viewer"
      style={{ position: 'relative', width: '100%', minHeight: 400 }}
    >
      <ControlPanel
        isVisible={true}
        showPanel={showPanel}
        onTogglePanel={() => setShowPanel(!showPanel)}
        showSuperior={showSuperior}
        showInferior={showInferior}
        onToggleSuperior={handleToggleSuperior}
        onToggleInferior={handleToggleInferior}
        onLightXChange={handleLightXChange}
        onLightYChange={handleLightYChange}
        onLightZChange={handleLightZChange}
      />
      <FullscreenButton
        isFullscreen={isFullscreen}
        onToggle={handleToggleFullscreen}
      />
    </div>
  );
};

export default InvisalignViewer; 