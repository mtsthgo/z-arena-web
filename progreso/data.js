/*
 * Estado visible del proyecto. Actualiza este objeto al confirmar nuevos hallazgos.
 * El porcentaje global es una estimación humana del primer clip reproducible,
 * no un conteo automático de archivos ni de líneas de código.
 */
window.UFC_PROGRESS = {
  updatedAt: "2026-12-11",
  overall: 67,
  currentStage: "GLTF de control verificado; pose VBR original pendiente",
  currentSummary: "El cuerpo MCD con 15.260 vértices y 586 huesos conserva jerarquía, pesos y una acción de control en GLB. En VectorOffset, 273 patrones exactos se reutilizan en 1.722 assets; 20 clips con CTD/conteos iguales y bytes idénticos muestran curvas V3 distintas. Un barrido de todo el IL de FMT.Core confirma que VectorOffsetScale solo se carga y se reenvía: no hay consumidor de ese campo en la DLL. El runtime del juego sigue sin verificar; el playback VBR original aún no es plausible.",
  nextStep: "Buscar otro consumidor local o evidencia del runtime para VectorOffset/VectorOffsetScale; resolver CCM/orden de canales y la composición quaternion por joint.",
  quickStats: [
    { value: "4.349", label: "CBA extraídos", detail: "validación registrada" },
    { value: "41", label: "Canales VBR variables", detail: "primer clip neutral decodificado" },
    { value: "6", label: "Influencias por vértice", detail: "pesos e IDs TIEW confirmados" }
  ],
  route: [
    { at: 15, short: "BIG4", label: "Extracción", state: "done" },
    { at: 36, short: "CBA", label: "Estructuras", state: "active" },
    { at: 59, short: "DCT/VBR", label: "Keyframes", state: "active" },
    { at: 81, short: "SKEL", label: "Esqueleto", state: "active" },
    { at: 100, short: "BLENDER", label: "Reproducción", state: "pending" }
  ],
  milestones: [
    {
      number: "01", title: "Extraer y validar los CBA", owner: "Open Code / Mimo", progress: 100, status: "Completado",
      detail: "4.349 de 4.349 archivos validados; 4.253 bloques zstd y 96 raw."
    },
    {
      number: "02", title: "Entender los registros y enlazar el clip", owner: "Open Code + Codex", progress: 80, status: "En curso",
      detail: "Estructura GD.REF2/DAT2 y ocho arrays tipados confirmados; las referencias de 2.920 DCT se cruzaron con el banco local."
    },
    {
      number: "03", title: "Decodificar los canales de movimiento", owner: "Open Code + Codex", progress: 94, status: "En curso",
      detail: "DCT exportado a 393 curvas × 504 frames y primer VBR corporal decodificado en 134 frames. Falta resolver VectorOffset, la asignación de IDs float, unidades y semántica de reproducción."
    },
    {
      number: "04", title: "Relacionar canales con el esqueleto", owner: "Codex", progress: 88, status: "Cruce candidato",
      detail: "Los 116 IDs VBR se validaron contra RigAsset y TIEW aporta IDs de skinning hasta 549, dentro del rango de 552 joints masculinos. El mapeo directo frente a paleta sigue pendiente."
    },
    {
      number: "05", title: "Reconstruir y reproducir en Blender", owner: "Equipo", progress: 57, status: "Skinning parcial corroborado",
      detail: "Blender reabre el cuerpo MCD: 15.260 vértices y 238 grupos. Cinco cadenas de control deforman las zonas esperadas; seis huesos con pesos directos mueven 396–792 vértices de su grupo, sin salir de la cadena. Falta validar la paleta completa y el playback VBR."
    },
    {
      number: "06", title: "Exportar una salida utilizable", owner: "Equipo", progress: 20, status: "Pipeline GLTF de control verificado",
      detail: "Una GLB de control conserva 15.260 vértices, 586 huesos y su jerarquía, hasta seis influencias y keyframes de LeftFoot. Error mundial máximo de malla 8,21e-6 y de peso 2,15e-4. Falta conectar y exportar el VBR original."
    }
  ],
  evidence: [
    { tag: "GLTF", title: "GLB conserva skinning, jerarquía y una acción manual", text: "Round-trip Blender 5.3.1: 15.260 vértices, 27.320 caras y 586 huesos sin diferencias parentales. Se mantienen hasta seis influencias; error máximo de peso 2,15e-4. La pose LeftFoot de frames 1/7/13 mueve 1.035 vértices con error mundial máximo de 8,21e-6. Acción sintética, no VBR UFC." },
    { tag: "BLENDER", title: "Seis grupos TIEW con peso directo deforman su región", text: "RM_Left/RightForeArmTwist3_Root, RM_Left/RightUpLegTwist1_Root y Left/RightFoot mueven 396–792 vértices de su grupo directo. Los seis conjuntos movidos quedan dentro de sus cadenas; centroides simétricos caen en antebrazos, muslos y pies. Respalda esos seis IDs ordinales, no toda la paleta." },
    { tag: "BLENDER", title: "Cinco cadenas manuales deforman las regiones esperadas", text: "Poses aisladas de LeftArm, RightArm, LeftUpLeg, RightUpLeg y Spine1 mueven vértices ponderados dentro de sus cadenas descendientes: ~3,9k por brazo, ~2,8k por pierna y ~9,5k por Spine1. Apoya el orden candidato en esas zonas; no prueba toda la paleta ni el VBR." },
    { tag: "VBR", title: "Prueba directa de pose neutral queda invalidada", text: "La Action con 27 quaternion y otra con los 85 quaternion disponibles tienen 134 claves, pero sus renders quedan distorsionados; al añadir vector3 la desviación aumenta. Se desconoce si el origen es la asignación de canales o el espacio relativo a LocalTransforms, así que no se afirma playback correcto." },
    { tag: "VBR", title: "24 órdenes quaternion no resuelven la pose", text: "En 85 canales nombrados, la permutación que más acerca los valores al rest local reduce el error angular mediano de 169,56° a 31,24°, pero dobla/desorienta la malla. Cuatro conversiones de espacio tampoco la recuperan; se conserva x/y/z/w según la referencia FMT hasta tener evidencia adicional." },
    { tag: "VBR", title: "Un cambio global de ejes tampoco corrige la pose", text: "Se probaron las 24 permutaciones de ejes propias con q_blender = B·q_source·B⁻¹. La candidata con mayor relación vertical Y/(X,Z)=1,876 sigue dejando el cuerpo plegado, con extensión 1,72×3,23×1,70 frente a 4,19×5,00×1,47 en bind. La conversión por joint sigue pendiente." },
    { tag: "VBR", title: "VectorOffset varía entre clips", text: "5.287 de 8.321 VBR tienen bytes de VectorOffset. Su tamaño muestra correlación moderada con NumKeys (r=0,397; r=0,436 si se excluyen vacíos), pero no una fórmula fija por frames o canales vectoriales probada. En 64 clips de igual CTD/conteos, 34 regiones no vacías cambian de tamaño; su semántica continúa abierta." },
    { tag: "VBR", title: "El prefijo VectorOffset no cuenta carriles V3 activos", text: "En 34 clips del mismo CTD/conteos con VectorOffset, el u16 little-endian inicial se cotejó con el número de carriles V3 dinámicos que varían (seis umbrales de 1e-6 a 0,1): no coincide en ninguno. Su gramática sigue sin identificar." },
    { tag: "VBR", title: "Patrones exactos de VectorOffset se reutilizan entre clips", text: "En 8.321 VBR, 5.287 regiones no vacías contienen 3.838 secuencias distintas; 273 se repiten en 1.722 assets. Incluso fijando CTD y los seis conteos, 311 grupos comparten bytes exactos. No revela aún su significado: en 34 clips del mismo CTD/conteos, los 34 patrones siguen siendo únicos." },
    { tag: "VBR", title: "VectorOffset idéntico acompaña curvas V3 distintas", text: "En 20 clips con igual CTD/conteos y VectorOffset `01000181`, `NumKeys` varía entre 112 y 161. El rango del primer V3 dinámico cambia en los 3 ejes (20 rangos X, 19 Y y 20 Z). Esos cuatro bytes no son las muestras V3 por cuadro; todavía pueden ser metadatos compartidos de codec, escala o sesgo." },
    { tag: "FMT", title: "FMT.Core completo no contiene consumidor de VectorOffsetScale", text: "Barrido case-insensitive de todo el IL de la DLL local: las seis coincidencias son declaraciones, lectura del nombre del campo y copia de _vecOffScale a VbrAnimation.VecOffScale. No hay lectura posterior ni consumidor en esa DLL. La reconstrucción v40 queda descartada; el runtime de UFC 4 sigue sin verificarse." },
    { tag: "VBR", title: "CCM varía con el clip aun bajo el mismo rig", text: "El barrido cubre 8.321 VBR sin errores de límites. El tamaño CCM no equivale al conteo dinámico o constante. En 64 recursos con la misma clave CTD y los mismos conteos aparecen 12 patrones, principalmente de 39 B; la semántica sigue abierta." },
    { tag: "VBR", title: "Cotejo de quaternion contra rest pose no confirma mapeo directo", text: "Auditoría en Blender: 58 canales constantes y 27 dinámicos con nombre coincidente. El error angular mediano contra rest local es 172,61° y 83,23°, respectivamente; solo 1/58 constantes y 3/27 dinámicos quedan a ≤10° en la primera muestra. Esto no distingue CCM/orden, espacio de coordenadas o clip no neutral; no valida playback." },
    { tag: "BLENDER", title: "Malla corporal MCD visible y enlazada en bind pose", text: "El cuerpo masculino se reabrió en Blender con 15.260 vértices, 27.320 triángulos, 238 grupos TIEW y Armature modifier sobre 552 joints/586 nodos. Delta de reposo 5,4e-7. El índice directo sigue siendo candidato y todavía no se aplicó el clip." },
    { tag: "MCD", title: "Pesos e IDs de skinning aislados en TIEW", text: "Los cuerpos base declaran seis influencias por vértice: 15.260 masculino y 15.222 femenino. El cuerpo masculino ya se muestra estático en Blender; el remapeo definitivo de IDs a joints sigue pendiente." },
    { tag: "CBA", title: "La secuencia y el subclip están enlazados", text: "ClipControllerAsset.Anim coincide con la clave __key del DctAnimationAsset analizado." },
    { tag: "DCT", title: "Ocho arrays DCT mapeados", text: "Tipos, orden, tamaños y punteros validados en 2.920/2.920 DCT; KeyTimes coincide con NumKeys y DofTableDescBytes con NumFloatVec." },
    { tag: "DCT", title: "Data DCT reconstruido a vectores", text: "El clip corto produce 34×98 vectores y el piloto 504×99. El piloto consume 309.567/309.760 bits; falta confirmar tipos y significado de cada canal." },
    { tag: "DCT", title: "DCT del corpus identificado como facial", text: "Los 2.920 DctAnimationAsset usan FaceposerDSL → Faceposer. ChannelToDofIds coincide con NumFloat en 2.916; cuatro referencias no aparecen en ufc.cba." },
    { tag: "DCT", title: "Empaque Float4 y relleno final auditados", text: "NumFloatVec=ceil(NumFloat/4) en 2.920/2.920 DCT; los carriles sobrantes tienen bases y anchos de bits cero en 2.916/2.916." },
    { tag: "DCT", title: "393 DOFs asociados con 99 canales Float4", text: "El agrupamiento secuencial x/y/z/w ocupa el primer lugar entre 24 permutaciones globales: 74 curvas *_S[XYZ] quedan cerca de escala 1; la permutación explícita por canal sigue pendiente." },
    { tag: "DCT", title: "Los 393 DOFs del piloto son slots Float", text: "LayoutEntry.Type=10 identifica Float en las 401 entradas Faceposer; el CTD del piloto conserva 393 nombres en el mismo orden tras ocho omisiones. No hay índice de permutación explícito en DctAnimationAsset." },
    { tag: "DCT", title: "Curvas de escala y controles perfilados", text: "Las 74 curvas de escala permanecen entre 0,659 y 1,439. Se distinguen 49 controles; AimTargetY llega a 411,8, así que no se deben tratar todos los floats como transformaciones de hueso." },
    { tag: "DCT", title: "Curvas nombradas exportadas por frame", text: "JSON intermedio con 393 curvas × 504 frames (198.072 muestras), KeyTimes UInt16 verificado como 0–503; incluye nombres, IDs, componente Float4 y binding candidato al SKEL." },
    { tag: "VBR", title: "116 IDs VBR enlazados a slots nombrados", text: "RigAsset.DofIds + DofSetIdIndices y DofSetAsset.Slots producen 116 candidatos únicos, idénticos en ufc_rig y octagongirl_rig; 95 coinciden con 84 joints del SKEL." },
    { tag: "VBR", title: "Primer clip corporal decodificado", text: "El neutral produce 134 frames: 29 quaternion, 9 vector3 y 3 float variables, además de 75 valores constantes reconstruidos desde ConstantPalette." },
    { tag: "VBR", title: "Bloques y paleta VBR interpretados", text: "FrameBlockSizes son longitudes en bytes que incluyen 3 bytes de cabecera; los 17 bloques cubren Data[908:5698] sin salir de sus límites. Los 279 índices constantes apuntan a 178 floats de paleta." },
    { tag: "VBR", title: "VectorOffset queda aislado como flujo propio", text: "5.287/8.321 VBR tienen esta región. Su tamaño no sigue una regla simple por bloque ni por cantidad de componentes; falta decodificar su relación con trayectoria." },
    { tag: "VBR", title: "Tipos VBR totales concuerdan con los slots", text: "Los nombres/tipos suman 93 quaternion (.q), 15 vector3 (.t/.s) y 8 float (.vel/.height), igual a los conteos dinámicos+constantes. Se sigue comprobando el orden de IDs para los canales float." },
    { tag: "VBR", title: "Sufijos vectoriales distinguen traslación y escala", text: "La asignación candidata de los nueve vector3 variables incluye 8 slots .t y 1 .s; entre los seis constantes hay 3 .t y 3 .s. El orden de los ocho .vel/.height queda pendiente de ConstChanMap." },
    { tag: "BLENDER", title: "FMT confirma carriles quaternion x/y/z/w", text: "VbrAnimationAsset.ConvertToInternal pasa raw[4*i..+3] y los valores constantes a Quaternion(x,y,z,w). El orden de componentes queda confirmado; la comparación con SKEL no resuelve si son rotaciones absolutas o deltas." },
    { tag: "BLENDER", title: "Action VBR cotejada cuadro por cuadro", text: "Tras reabrir el .blend, 27 canales × 134 cuadros (3.618 muestras) coinciden con el JSON decodificado; error absoluto máximo 2,98e-8. Esto no confirma pose ni movimiento visual." },
    { tag: "SKEL", title: "Matrices de reposo RSF conservadas en Blender", text: "586/586 huesos y sus padres coinciden. Contra las matrices mundiales RSF: error máximo de posición 4,77e-7, ángulo 0,213° y escala 2,89e-5." },
    { tag: "FMT", title: "Aplicación FMT delegada a un helper externo", text: "AnimationExporterFBX serializa rig y canales aparte, fija fps=30 y busca fbx_helper.py. En la DLL FMT.Core local no aparecen llamadas que apliquen TimeScale/FPSScale; el comportamiento del runtime sigue pendiente." },
    { tag: "VBR", title: "IDs almacenados agrupados por tipo", text: "ChannelToDofIds[0..92] son quaternion, [93..107] vector3 y [108..115] float. El decoder confirma el orden dinámico/constante de quaternion y vector3; la asignación de los ocho canales float sigue en comprobación." },
    { tag: "SKEL", title: "Canales faciales cruzados con joints", text: "El orden x/y/z/w enlaza 344/393 DOFs con 65 joints faciales y es el mejor de 24 permutaciones globales. No aparece un campo que confirme reordenamientos por canal." },
    { tag: "VBR", title: "Conteos del codec VBR validados", text: "En 8.321/8.321 VBR, los conteos dinámicos y constantes suman ChannelToDofIds; FrameBlockSizes y ConstantPalette coinciden con sus metadatos." },
    { tag: "VBR", title: "Muestra neutral seleccionada para el cuerpo", text: "seq_ufc2_pres_038_pacing_os_stand_neutral enlaza a un VBR de 134 cuadros: 29 canales quaternion, 9 vector3 y 3 float, bajo AnimRigDSL." },
    { tag: "SKEL", title: "Slots VBR cotejados por nombre con el SKEL", text: "El cruce recursivo registra 3.387 slots; 848 entradas comparten nombre base con 84 joints. Esto es evidencia de rig, aún no mapea los 116 IDs a canales." },
    { tag: "SKEL", title: "Jerarquía del esqueleto reconstruida", text: "Los 552 joints tienen parentales; sus matrices world coinciden con la composición local × padre con error máximo 9,51e-7." }
  ],
  timeline: [
    { date: "11 DIC 2026", tone: "codex", title: "Barrido completo confirma que FMT.Core no consume VectorOffsetScale", text: "El IL de toda la DLL contiene solo las declaraciones y la copia del campo, sin lectura durante el decode. La fórmula ensayada en v40 queda descartada; esto no determina qué hace el runtime del juego. Global: 67%." },
    { date: "11 DIC 2026", tone: "codex", title: "Corrección: FMT.Core no usa VectorOffsetScale en este decode", text: "Revisión directa de la DLL local: VectorOffsetScale se carga y reenvía, pero no se lee al decodificar; las posiciones se emiten desde curvas interpoladas. La fórmula aplicada exploratoriamente queda descartada como confirmada. Runtime de UFC 4 pendiente; global 67%." },
    { date: "11 DIC 2026", tone: "codex", title: "VectorOffset idéntico contrasta con curvas V3 distintas", text: "En 20 clips con el mismo CTD y conteos, `01000181` se repite pero los rangos del primer V3 cambian en los tres ejes y NumKeys va de 112 a 161. Se acota que no son esas muestras por cuadro; su semántica sigue abierta. Global: 67%." },
    { date: "11 DIC 2026", tone: "codex", title: "Patrones VectorOffset reutilizados medidos en el corpus", text: "Barrido de 8.321 VBR: 273 secuencias exactas reaparecen en 1.722 assets, incluidas 311 agrupaciones con CTD y conteos iguales. Esto demuestra reutilización binaria, no decodifica la semántica. El global permanece en 67%." },
    { date: "11 DIC 2026", tone: "active", title: "Prefijo VectorOffset no es cuenta de carriles V3", text: "En 34 clips con mismo rig/conteos, el u16 inicial no coincide con el número de carriles V3 activos en seis umbrales probados. El campo sigue sin decodificar; global 67%." },
    { date: "11 DIC 2026", tone: "active", title: "VectorOffset muestra tamaño dependiente del clip", text: "Barrido de 8.321 VBR: 5.287 tienen VectorOffset y el tamaño correlaciona moderadamente con NumKeys, sin regla fija por cantidad de canales. Datos y semántica pendientes; global sigue en 67%." },
    { date: "11 DIC 2026", tone: "active", title: "Cambios globales de ejes descartados como solución", text: "24 conversiones q′=B·q·B⁻¹ sobre el clip neutral no recuperan una pose plausible. Una transformación por base local de cada joint y el orden CCM/CTD siguen pendientes. El global queda en 67%." },
    { date: "11 DIC 2026", tone: "active", title: "Auditoría de quaternion y CCM acota el diagnóstico", text: "Se probaron 24 permutaciones y cuatro conversiones de espacio en Blender; ninguna da una pose plausible. El barrido de 8.321 VBR halló 12 patrones CCM bajo una misma clave CTD y conteos. El porcentaje se mantiene en 67% hasta reproducir un clip original." },
    { date: "11 DIC 2026", tone: "codex", title: "Auditoría VBR contra rest pose acota el problema", text: "58 canales constantes y 27 dinámicos cotejados con rotaciones locales y globales del armature; la coincidencia directa es baja y no identifica la causa. Se mantiene 67%: faltan CCM, espacio de rotación y playback original." },
    { date: "11 DIC 2026", tone: "codex", title: "GLTF round-trip conserva cuerpo, seis pesos y acción", text: "La GLB de control reimportada tiene 15.260 vértices, 586 huesos con jerarquía exacta y hasta seis influencias. LeftFoot sobrevive en frames 1/7/13; error de malla máximo 8,21e-6. Hito de salida sube a 20%; falta la acción VBR original." },
    { date: "11 DIC 2026", tone: "codex", title: "Seis pesos TIEW directos deforman antebrazos, muslos y pies", text: "Poses aisladas de seis huesos con peso propio mueven 396–792 vértices ponderados; todos los desplazados quedan dentro de la cadena. El hito Blender sube a 57%; la animación VBR aún no reproduce una pose plausible." },
    { date: "11 DIC 2026", tone: "codex", title: "Cinco cadenas manuales validan zonas del skinning", text: "Poses controladas de ambos brazos, ambas piernas y Spine1 mueven vértices ponderados en sus regiones anatómicas esperadas; cinco renders independientes. El hito Blender sube a 53%; el playback VBR permanece pendiente." },
    { date: "11 DIC 2026", tone: "active", title: "Pose VBR directa no coincide con la postura neutral", text: "Se probaron 27 quaternion dinámicos y los 85 canales quaternion disponibles (134 cuadros); ambos se deforman. El orden DOF y la composición con LocalTransforms siguen sin resolver; el 67% no cambia." },
    { date: "11 DIC 2026", tone: "codex", title: "Malla corporal estática abierta en Blender", text: "MOEG/TIEW reconstruyen un cuerpo con 15.260 vértices, 27.320 triángulos y seis influencias. Al reabrir el .blend, 238 grupos y el armature de 586 nodos conservan bind pose con delta máximo 5,4e-7; el clip y el mapeo definitivo de IDs siguen pendientes." },
    { date: "11 DIC 2026", tone: "codex", title: "TIEW confirma pesos e IDs de skinning", text: "El cuerpo masculino y el femenino contienen seis pesos float32 más seis IDs uint16 por vértice; las sumas son 1. Los IDs caben en el SKEL masculino, pero la tabla de paleta y la geometría siguen pendientes." },
    { date: "11 DIC 2026", tone: "codex", title: "Matrices del Armature cotejadas contra RSF", text: "En Blender, los 586 huesos conservan la jerarquía (0 padres discrepantes); error máximo de posición 4,77e-7 y angular 0,213°. La pose de la Action sigue pendiente." },
    { date: "11 DIC 2026", tone: "codex", title: "FMT Core no revela aplicación de TimeScale", text: "En la única DLL del paquete local, TimeScale y FPSScale se cargan en SetData, pero no se encontraron llamadas a sus getters. AnimationExporterFBX fija fps=30 y delega en un helper externo; no se infiere el playback del juego." },
    { date: "11 DIC 2026", tone: "codex", title: "Action VBR cotejada en sus 134 cuadros", text: "27 canales dinámicos y 3.618 muestras coinciden con el JSON decodificado tras reabrir el archivo Blender; error máximo 2,98e-8. La pose y el movimiento visible siguen pendientes." },
    { date: "11 DIC 2026", tone: "codex", title: "FMT confirma el orden de componentes quaternion VBR", text: "ConvertToInternal lee los carriles dinámicos y constantes como x/y/z/w y crea Quaternion(x,y,z,w). La Action de Blender se reabre con 586 huesos, 108 F-curves y 134 cuadros; la aplicación sobre rest pose sigue pendiente." },
    { date: "11 DIC 2026", tone: "codex", title: "Tipo Float verificado para el DCT piloto", text: "El schema define LayoutEntry.Type en +0x10; los 401 slots Faceposer son tipo 10 y los 393 IDs del CTD coinciden en orden tras saltar ocho entradas." },
    { date: "11 DIC 2026", tone: "codex", title: "DCT facial aún no coincide con la pose local base", text: "Additive=0, pero frame 0 no correlaciona con las traslaciones locales del SKEL. No aplicamos las curvas como transforms absolutos hasta resolver espacio y base." },
    { date: "11 DIC 2026", tone: "codex", title: "VectorOffset auditado en 8.321 VBR", text: "5.287 assets tienen bytes de VectorOffset; solo 362 coinciden con el número de bloques o con bloques menos uno. El formato y su uso en trayectoria quedan como siguiente investigación." },
    { date: "11 DIC 2026", tone: "codex", title: "116 IDs VBR cruzados con nombres de rig", text: "Los IDs aparecen una vez en DofIds y se asignan a segmentos con igual cantidad de Slots; ambas variantes de rig coinciden en nombres y tipos." },
    { date: "11 DIC 2026", tone: "codex", title: "Decoder VBR del clip neutral", text: "Se reconstruyeron 134 frames, 41 canales variables y 75 constantes. Los 17 bloques son rangos en bytes, incluyen cabeceras de 3 bytes y terminan justo al final de Data." },
    { date: "11 DIC 2026", tone: "codex", title: "IDs VBR ordenados por tipo", text: "Los rangos 0–92, 93–107 y 108–115 son quaternion, vector3 y float. El orden dinámico/constante de quaternion y vector3 coincide con el decoder; float sigue en comprobación." },
    { date: "11 DIC 2026", tone: "codex", title: "Curvas DCT nombradas exportadas por frame", text: "El JSON intermedio conserva las 198.072 muestras, KeyTimes 0–503, nombres y bindings candidatos; 49 controles quedan sin aplicar al SKEL." },
    { date: "11 DIC 2026", tone: "codex", title: "393 DOFs asociados con 99 canales Float4", text: "La disposición x/y/z/w es la primera entre 24 permutaciones globales por coherencia de las curvas de escala; la tabla deja la relación por canal como candidata, no explícita." },
    { date: "11 DIC 2026", tone: "codex", title: "Valores faciales separados por tipo de nombre", text: "74 curvas de escala quedan entre 0,659 y 1,439; 49 controles incluyen AimTargetY hasta 411,8. Se preservan aparte de las 344 curvas con sufijos de transformación." },
    { date: "10 DIC 2026", tone: "codex", title: "344 DOFs faciales cruzados con 65 joints", text: "La asignación Float4 secuencial candidata combina los nombres del TSV de Open Code con el SKEL; 49 controles no tienen una coincidencia directa con joints." },
    { date: "10 DIC 2026", tone: "codex", title: "Empaque Float4 confirmado por conteos y relleno", text: "NumFloatVec=ceil(NumFloat/4) en 2.920 DCT; los carriles sobrantes no tienen datos en 2.916 recursos con relleno." },
    { date: "10 DIC 2026", tone: "codex", title: "Conteos VBR verificados en 8.321 assets", text: "Los seis conteos dinámicos/constantes suman ChannelToDofIds; FrameBlockSizes y ConstantPalette concuerdan con sus metadatos en todo el banco." },
    { date: "10 DIC 2026", tone: "codex", title: "Candidato VBR corporal enlazado con slots del SKEL", text: "El clip neutral aporta 134 cuadros y su AnimRigDSL contiene slots cuyos nombres coinciden con 84 joints del esqueleto; falta relacionar IDs y datos activos." },
    { date: "10 DIC 2026", tone: "codex", title: "Los 2.920 DCT del corpus son de Faceposer", text: "El escaneo cruzó CBA y ufc.cba: los DofSetList resuelven a FaceposerDSL. El piloto Moraga/Struve queda clasificado como facial, no corporal." },
    { date: "10 DIC 2026", tone: "codex", title: "Bitstream DCT reconstruido en dos clips", text: "Codex decodificó Data a vectores en una muestra corta y en el piloto; el mapeo a nombres y tipos de canal sigue pendiente." },
    { date: "10 DIC 2026", tone: "codex", title: "Ocho arrays DCT verificados en 2.920 recursos", text: "Codex mapeó tipos y punteros por campo; NumKeys, NumFloatVec y las cuatro bases Delta concuerdan en todo el corpus." },
    { date: "10 DIC 2026", tone: "active", title: "Mimo toma VBR y referencias DOF", text: "Quedó solicitado el mapeo de ChannelToDofAsset.IndexData para cruzar los 99 descriptores con nombres de canal y joints." },
    { date: "10 DIC 2026", tone: "codex", title: "Jerarquía de skeleton_male.skel reconstruida", text: "Parseo recursivo de 618 nodos. Los world matrices de los 552 joints coinciden con local × parentWorld; error máximo 9,51e-7." },
    { date: "10 DIC 2026", tone: "codex", title: "Enlace ClipController → DCT verificado", text: "La clave Anim del subclip coincide con __key del DctAnimationAsset; NumKeys=504 y KeyTimes=0…503." },
    { date: "10 DIC 2026", tone: "done", title: "Extracción CBA validada", text: "Los informes registran 4.349/4.349 archivos correctos, sin fallos de extracción." }
  ]
};
