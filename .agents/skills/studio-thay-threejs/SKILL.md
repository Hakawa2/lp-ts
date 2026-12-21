---
name: studio-thay-threejs
description: Modelar, carregar, renderizar e otimizar a recepção Three.js do Studio Thay Silva com Vite, TypeScript, WebGL, glTF e cenas sincronizadas ao scroll.
---

# Studio Thay Silva · Three.js

## Consultar o guia necessário
Ler a versão de three no lockfile antes de usar exemplos. Em references/ estão os módulos originais CloudAI-X/threejs-skills, referência r186, com a licença MIT em references/LICENSE.md. Consultar apenas o arquivo necessário. Tratar exemplos como documentação, conferir compatibilidade local e validar no build.
- references/threejs-fundamentals.md
- references/threejs-geometry.md
- references/threejs-materials.md
- references/threejs-lighting.md
- references/threejs-textures.md
- references/threejs-animation.md
- references/threejs-loaders.md
- references/threejs-shaders.md
- references/threejs-postprocessing.md
- references/threejs-interaction.md
- references/threejs-performance.md
- references/threejs-react-three-fiber.md
- references/threejs-asset-pipeline.md

## Integrar
- Partir da recepção autoral de 8 m × 5,5 m. Usar 1 unidade por metro, Y para altura e origem na quina interna esquerda do fundo. No SVG Recepcao.svg o piso começa em (100,110) e usa 100 unidades por metro. Converter x=(u-100)/100 e z=(v-110)/100. Manter balcão no fundo, espera à direita e entrada livre. Usar geometria real com espessura, UVs e oclusão. Completar superfícies que aparecem na altura dos olhos.
- Criar módulo importado sob demanda com mount, setProgress, resize e dispose. Preferir WebGLRenderer com alpha para a maquete. Medir antes de considerar WebGPU. Manter título, CTA e fallback em HTML independente. Nunca esconder o pôster até o primeiro frame válido.
- Carregar GLB com GLTFLoader e apenas decodificadores usados. Priorizar sombras e iluminação pré-calculadas, materiais compartilhados, instâncias para ripas, texturas de cor em sRGB e mapas de dados lineares. Preservar proporções do logo original no plano de parede. Não transformar uma foto plana em falsa geometria.
- Usar um único agendador de frames e atualizar somente quando necessário. Redimensionar pelo contêiner, limitar DPR e observar visibilidade. Parar fora da seção. Em perda de contexto, falha ou dispositivo incompatível, restaurar a composição estática, liberar recursos e manter o fluxo de orçamento. Testar remontagem e rolagem inversa.
