'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { 
  EyeIcon, 
  EyeSlashIcon, 
  ArrowsPointingOutIcon,
  ArrowPathIcon,
  CubeIcon
} from '@heroicons/react/24/outline';

interface Props {
  modelUrl?: string;
  modelUrls?: string[];
  className?: string;
}

const PatientModelViewer: React.FC<Props> = ({ modelUrl, modelUrls, className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [loadedModels, setLoadedModels] = useState<number>(0);
  const [totalModels, setTotalModels] = useState<number>(0);

  // Referencias de Three.js
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<any>(null);
  const meshesRef = useRef<THREE.Mesh[]>([]);
  const isInitialized = useRef(false);

  // Normalizar URLs de modelos
  const urls = modelUrls || (modelUrl ? [modelUrl] : []);

  useEffect(() => {
    if (!containerRef.current || urls.length === 0) return;

    // Evitar múltiples inicializaciones
    if (isInitialized.current) {
      return;
    }

    setLoading(true);
    setError(null);
    setLoadedModels(0);
    setTotalModels(urls.length);

    // Limpiar canvas existente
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
    const height = containerRef.current.offsetHeight || 400;

    // Escena
    const scene = new THREE.Scene();
    
    // Fondo minimalista
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const context = canvas.getContext('2d');
    
    if (context) {
      const gradient = context.createLinearGradient(0, 0, 0, 1024);
      gradient.addColorStop(0, '#f8f9fa');
      gradient.addColorStop(0.3, '#e9ecef');
      gradient.addColorStop(0.7, '#dee2e6');
      gradient.addColorStop(1, '#ced4da');
      
      context.fillStyle = gradient;
      context.fillRect(0, 0, 1024, 1024);
      
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      
      scene.background = texture;
    }
    sceneRef.current = scene;

    // Cámara
    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 1000);
    camera.position.set(0, 10, isMobile() ? 240 : 200);

    // Renderizador
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setClearColor(0xf8f9fa, 1);
    renderer.domElement.style.borderRadius = '8px';
    renderer.domElement.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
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

    // Luces
    const ambientLight = new THREE.AmbientLight(0xf5f5f5, 1.2);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xfafafa, 4.5);
    directionalLight.position.set(2.5, 2.5, 2.5);
    scene.add(directionalLight);

    const fillLight = new THREE.DirectionalLight(0xb0c4de, 0.8);
    fillLight.position.set(-2, -2, 2);
    scene.add(fillLight);

    // Cargar múltiples modelos
    const loader = new PLYLoader();
    const meshes: THREE.Mesh[] = [];
    let loadedCount = 0;
    
    urls.forEach((url, index) => {
      loader.load(
        url,
        function (geometry: THREE.BufferGeometry) {
          geometry.computeVertexNormals();
          
          let material: THREE.Material;
          if (geometry.hasAttribute('color')) {
            material = new THREE.MeshPhysicalMaterial({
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
            // Diferentes colores para cada modelo
            const colors = [0x8f8f8f, 0x6b7280, 0x4b5563, 0x374151];
            const color = colors[index % colors.length];
            
            material = new THREE.MeshPhysicalMaterial({
              color: color,
              metalness: 0.05,
              roughness: 0.2,
              clearcoat: 0.4,
              clearcoatRoughness: 0.2,
              reflectivity: 0.4,
              transmission: 0.03,
              ior: 1.4,
              thickness: 0.1,
              sheen: 0.1,
              sheenColor: new THREE.Color(color),
              sheenRoughness: 0.3
            });
          }
          
          const mesh = new THREE.Mesh(geometry, material);
          mesh.rotation.x = -Math.PI / 2;
          mesh.castShadow = false;
          mesh.receiveShadow = false;
          
          // Posicionar modelos ligeramente separados si hay múltiples
          if (urls.length > 1) {
            const offset = (index - (urls.length - 1) / 2) * 2;
            mesh.position.x = offset;
          }
          
          // Ajustar escala para móvil
          if (isMobile()) {
            mesh.scale.set(0.6, 0.6, 0.6);
          }
          
          scene.add(mesh);
          meshes.push(mesh);
          
          loadedCount++;
          setLoadedModels(loadedCount);
          
          // Si todos los modelos están cargados
          if (loadedCount === urls.length) {
            meshesRef.current = meshes;
            setLoading(false);
            isInitialized.current = true;
          }
        },
        function (progress) {
          // Progreso de carga
          console.log(`Cargando modelo ${index + 1}:`, (progress.loaded / progress.total * 100) + '%');
        },
        function (error) {
          console.error(`Error cargando modelo ${index + 1}:`, error);
          setError(`Error al cargar el modelo ${index + 1}`);
          setLoading(false);
        }
      );
    });

    // Detectar si es móvil
    function isMobile(): boolean {
      return window.innerWidth < 768 || /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
    }

    // Manejar redimensionamiento
    function resizeRenderer(): void {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    window.addEventListener('resize', resizeRenderer);

    // Animación
    function animate(): void {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    // Limpieza
    return () => {
      isInitialized.current = false;
      window.removeEventListener('resize', resizeRenderer);
      
      if (controlsRef.current) {
        controlsRef.current.dispose();
        controlsRef.current = null;
      }
      
      if (rendererRef.current) {
        if (containerRef.current && rendererRef.current.domElement.parentNode === containerRef.current) {
          containerRef.current.removeChild(rendererRef.current.domElement);
        }
        rendererRef.current.dispose();
        rendererRef.current = null;
      }
      
      if (sceneRef.current) {
        sceneRef.current.clear();
        sceneRef.current = null;
      }
      
      meshesRef.current = [];
    };
  }, [urls]);

  const handleResetView = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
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

  // Escuchar cambios de fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Contenedor del visor */}
      <div
        ref={containerRef}
        className="w-full h-full bg-gray-100 rounded-lg overflow-hidden"
        style={{ position: 'relative' }}
      >
        {/* Estado de carga */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-90 z-10">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
              <p className="text-sm text-gray-600">
                Cargando modelos 3D... ({loadedModels}/{totalModels})
              </p>
            </div>
          </div>
        )}

        {/* Estado de error */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-90 z-10">
            <div className="text-center">
              <CubeIcon className="mx-auto h-8 w-8 text-red-400 mb-2" />
              <p className="text-sm text-gray-600">{error}</p>
            </div>
          </div>
        )}

        {/* Controles flotantes */}
        {!loading && !error && (
          <div className="absolute top-4 right-4 z-20">
            <div className="flex flex-col space-y-2">
              {/* Botón de controles */}
              <button
                onClick={() => setShowControls(!showControls)}
                className="p-2 bg-white bg-opacity-90 rounded-lg shadow-md hover:bg-opacity-100 transition-all"
                title={showControls ? 'Ocultar controles' : 'Mostrar controles'}
              >
                {showControls ? (
                  <EyeSlashIcon className="h-4 w-4 text-gray-600" />
                ) : (
                  <EyeIcon className="h-4 w-4 text-gray-600" />
                )}
              </button>

              {/* Botón de reset */}
              <button
                onClick={handleResetView}
                className="p-2 bg-white bg-opacity-90 rounded-lg shadow-md hover:bg-opacity-100 transition-all"
                title="Resetear vista"
              >
                <ArrowPathIcon className="h-4 w-4 text-gray-600" />
              </button>

              {/* Botón de pantalla completa */}
              <button
                onClick={handleToggleFullscreen}
                className="p-2 bg-white bg-opacity-90 rounded-lg shadow-md hover:bg-opacity-100 transition-all"
                title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              >
                <ArrowsPointingOutIcon className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          </div>
        )}

        {/* Panel de controles */}
        {showControls && !loading && !error && (
          <div className="absolute bottom-4 left-4 z-20">
            <div className="bg-white bg-opacity-90 rounded-lg shadow-md p-3">
              <div className="text-xs text-gray-600 mb-2">Controles:</div>
              <div className="text-xs text-gray-500 space-y-1">
                <div>• Arrastra para rotar</div>
                <div>• Scroll para zoom</div>
                <div>• Click derecho para mover</div>
                {urls.length > 1 && (
                  <div>• {urls.length} modelos cargados</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientModelViewer; 