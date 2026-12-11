/*
 * Estado visible del proyecto. Actualiza este objeto al confirmar nuevos hallazgos.
 * El porcentaje global es una estimación humana del primer clip reproducible,
 * no un conteo automático de archivos ni de líneas de código.
 */
window.UFC_PROGRESS = {
  updatedAt: "2026-12-11",
  overall: 51,
  currentStage: "IDs VBR cruzados con el rig",
  currentSummary: "En el VBR neutral, los 116 IDs se asociaron con slots nombrados candidatos en ufc_rig y octagongirl_rig; ambas variantes coinciden. 95 slots corresponden a 84 joints. Los IDs están agrupados por tipo y sus límites coinciden con los conteos VBR; la partición dinámica dentro de cada grupo y FrameBlockSizes siguen pendientes.",
  nextStep: "Open Code contrasta los prefijos dinámicos candidatos con Data y ConstantPalette, y determina cómo FrameBlockSizes delimita cada bloque. Codex prepara el decoder usando la tabla de nombres y tipos.",
  quickStats: [
    { value: "4.349", label: "CBA extraídos", detail: "validación registrada" },
    { value: "116", label: "Slots VBR mapeados", detail: "IDs a nombres candidatos" },
    { value: "84", label: "Joints del rig", detail: "95 slots coinciden por nombre" }
  ],
  route: [
    { at: 15, short: "BIG4", label: "Extracción", state: "done" },
    { at: 36, short: "CBA", label: "Estructuras", state: "active" },
    { at: 59, short: "DCT", label: "Keyframes", state: "active" },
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
      number: "03", title: "Decodificar los canales de movimiento", owner: "Open Code + Codex", progress: 90, status: "En curso",
      detail: "DCT exportado a 393 curvas × 504 frames. En el VBR, los 116 IDs están en grupos por tipo cuyas fronteras coinciden con los conteos; hay que confirmar la partición dinámica contra Data y la paleta."
    },
    {
      number: "04", title: "Relacionar canales con el esqueleto", owner: "Codex", progress: 82, status: "En curso",
      detail: "El VBR asocia 95 slots con 84 joints y los nombres coinciden en dos rigs. La tabla usa segmentos candidatos de DofIds; la semántica de los canales sigue en revisión."
    },
    {
      number: "05", title: "Reconstruir y reproducir en Blender", owner: "Equipo", progress: 15, status: "En preparación",
      detail: "La serie de curvas nombradas está lista como JSON intermedio; falta confirmar unidades, espacio local/global y valores absolutos o aditivos antes de aplicarla al rig."
    },
    {
      number: "06", title: "Exportar una salida utilizable", owner: "Equipo", progress: 0, status: "Pendiente",
      detail: "Preparar una exportación FBX o GLTF cuando la reproducción esté validada."
    }
  ],
  evidence: [
    { tag: "CBA", title: "La secuencia y el subclip están enlazados", text: "ClipControllerAsset.Anim coincide con la clave __key del DctAnimationAsset analizado." },
    { tag: "DCT", title: "Ocho arrays DCT mapeados", text: "Tipos, orden, tamaños y punteros validados en 2.920/2.920 DCT; KeyTimes coincide con NumKeys y DofTableDescBytes con NumFloatVec." },
    { tag: "DCT", title: "Data DCT reconstruido a vectores", text: "El clip corto produce 34×98 vectores y el piloto 504×99. El piloto consume 309.567/309.760 bits; falta confirmar tipos y significado de cada canal." },
    { tag: "DCT", title: "DCT del corpus identificado como facial", text: "Los 2.920 DctAnimationAsset usan FaceposerDSL → Faceposer. ChannelToDofIds coincide con NumFloat en 2.916; cuatro referencias no aparecen en ufc.cba." },
    { tag: "DCT", title: "Empaque Float4 y relleno final auditados", text: "NumFloatVec=ceil(NumFloat/4) en 2.920/2.920 DCT; los carriles sobrantes tienen bases y anchos de bits cero en 2.916/2.916." },
    { tag: "DCT", title: "393 DOFs asociados con 99 canales Float4", text: "El agrupamiento secuencial x/y/z/w ocupa el primer lugar entre 24 permutaciones globales: 74 curvas *_S[XYZ] quedan cerca de escala 1; la permutación explícita por canal sigue pendiente." },
    { tag: "DCT", title: "Curvas de escala y controles perfilados", text: "Las 74 curvas de escala permanecen entre 0,659 y 1,439. Se distinguen 49 controles; AimTargetY llega a 411,8, así que no se deben tratar todos los floats como transformaciones de hueso." },
    { tag: "DCT", title: "Curvas nombradas exportadas por frame", text: "JSON intermedio con 393 curvas × 504 frames (198.072 muestras), KeyTimes UInt16 verificado como 0–503; incluye nombres, IDs, componente Float4 y binding candidato al SKEL." },
    { tag: "VBR", title: "116 IDs VBR enlazados a slots nombrados", text: "RigAsset.DofIds + DofSetIdIndices y DofSetAsset.Slots producen 116 candidatos únicos, idénticos en ufc_rig y octagongirl_rig; 95 coinciden con 84 joints del SKEL." },
    { tag: "VBR", title: "Tipos VBR totales concuerdan con los slots", text: "Los nombres/tipos suman 93 quaternion (.q), 15 vector3 (.t/.s) y 8 float (.vel/.height), igual a los conteos dinámicos+constantes. La partición exacta sigue pendiente." },
    { tag: "VBR", title: "IDs almacenados agrupados por tipo", text: "ChannelToDofIds[0..92] son quaternion, [93..107] vector3 y [108..115] float; las fronteras coinciden con 29+64, 9+6 y 3+5. El prefijo dinámico dentro de cada grupo aún debe cotejarse con Data." },
    { tag: "SKEL", title: "Canales faciales cruzados con joints", text: "El orden x/y/z/w enlaza 344/393 DOFs con 65 joints faciales y es el mejor de 24 permutaciones globales. No aparece un campo que confirme reordenamientos por canal." },
    { tag: "VBR", title: "Conteos del codec VBR validados", text: "En 8.321/8.321 VBR, los conteos dinámicos y constantes suman ChannelToDofIds; FrameBlockSizes y ConstantPalette coinciden con sus metadatos." },
    { tag: "VBR", title: "Muestra neutral seleccionada para el cuerpo", text: "seq_ufc2_pres_038_pacing_os_stand_neutral enlaza a un VBR de 134 cuadros: 29 canales quaternion, 9 vector3 y 3 float, bajo AnimRigDSL." },
    { tag: "SKEL", title: "Slots VBR cotejados por nombre con el SKEL", text: "El cruce recursivo registra 3.387 slots; 848 entradas comparten nombre base con 84 joints. Esto es evidencia de rig, aún no mapea los 116 IDs a canales." },
    { tag: "SKEL", title: "Jerarquía del esqueleto reconstruida", text: "Los 552 joints tienen parentales; sus matrices world coinciden con la composición local × padre con error máximo 9,51e-7." }
  ],
  timeline: [
    { date: "11 DIC 2026", tone: "codex", title: "116 IDs VBR cruzados con nombres de rig", text: "Los IDs aparecen una vez en DofIds y se asignan a segmentos con igual cantidad de Slots; ambas variantes de rig coinciden en nombres y tipos." },
    { date: "11 DIC 2026", tone: "codex", title: "IDs VBR ordenados por tipo", text: "Los rangos 0–92, 93–107 y 108–115 son quaternion, vector3 y float. La selección dinámica dentro de cada rango sigue sin confirmarse." },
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
