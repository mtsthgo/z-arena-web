/*
 * Estado visible del proyecto. Actualiza este objeto al confirmar nuevos hallazgos.
 * El porcentaje global es una estimación humana del primer clip reproducible,
 * no un conteo automático de archivos ni de líneas de código.
 */
window.UFC_PROGRESS = {
  updatedAt: "2026-12-10",
  overall: 35,
  currentStage: "Bitstream DCT decodificado",
  currentSummary: "Codex reconstruyó vectores del bitstream Data en dos recursos: 34×98 en el clip corto y 504×99 en el piloto. Mimo continúa con VBR y el enlace de canales DOF con el esqueleto.",
  nextStep: "Asignar nombres y tipos a los 99 vectores con ChannelToDofAsset/DofSetList; después aplicar las curvas al árbol de 552 joints y reproducir el piloto en Blender.",
  quickStats: [
    { value: "4.349", label: "CBA extraídos", detail: "validación registrada" },
    { value: "2", label: "DCT decodificados", detail: "piloto + clip corto" },
    { value: "552", label: "Joints en SKEL", detail: "jerarquía confirmada" }
  ],
  route: [
    { at: 15, short: "BIG4", label: "Extracción", state: "done" },
    { at: 36, short: "CBA", label: "Estructuras", state: "active" },
    { at: 59, short: "DCT", label: "Keyframes", state: "active" },
    { at: 81, short: "SKEL", label: "Esqueleto", state: "pending" },
    { at: 100, short: "BLENDER", label: "Reproducción", state: "pending" }
  ],
  milestones: [
    {
      number: "01", title: "Extraer y validar los CBA", owner: "Open Code / Mimo", progress: 100, status: "Completado",
      detail: "4.349 de 4.349 archivos validados; 4.253 bloques zstd y 96 raw."
    },
    {
      number: "02", title: "Entender los registros y enlazar el clip", owner: "Open Code + Codex", progress: 75, status: "En curso",
      detail: "Estructura GD.REF2/DAT2, enlace ClipController → DCT y ocho arrays tipados ya confirmados."
    },
    {
      number: "03", title: "Decodificar los canales de movimiento", owner: "Open Code + Codex", progress: 55, status: "En curso",
      detail: "Los ocho arrays están mapeados en 2.920 DCT y Data ya produce vectores en dos clips; falta asignar nombre y tipo a cada canal."
    },
    {
      number: "04", title: "Relacionar canales con el esqueleto", owner: "Codex", progress: 45, status: "En curso",
      detail: "Jerarquía recursiva y matrices de 552 joints confirmadas; falta enlazar ChannelToDofAsset/DofSetList con los canales de animación."
    },
    {
      number: "05", title: "Reconstruir y reproducir en Blender", owner: "Equipo", progress: 0, status: "Pendiente",
      detail: "Crear el primer clip animado y comprobar orientación, tiempos y nombres de huesos."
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
    { tag: "SKEL", title: "Jerarquía del esqueleto reconstruida", text: "Los 552 joints tienen parentales; sus matrices world coinciden con la composición local × padre con error máximo 9,51e-7." }
  ],
  timeline: [
    { date: "10 DIC 2026", tone: "codex", title: "Bitstream DCT reconstruido en dos clips", text: "Codex decodificó Data a vectores en una muestra corta y en el piloto; el mapeo a nombres y tipos de canal sigue pendiente." },
    { date: "10 DIC 2026", tone: "codex", title: "Ocho arrays DCT verificados en 2.920 recursos", text: "Codex mapeó tipos y punteros por campo; NumKeys, NumFloatVec y las cuatro bases Delta concuerdan en todo el corpus." },
    { date: "10 DIC 2026", tone: "active", title: "Mimo toma VBR y referencias DOF", text: "Quedó solicitado el mapeo de ChannelToDofAsset.IndexData para cruzar los 99 descriptores con nombres de canal y joints." },
    { date: "10 DIC 2026", tone: "codex", title: "Jerarquía de skeleton_male.skel reconstruida", text: "Parseo recursivo de 618 nodos. Los world matrices de los 552 joints coinciden con local × parentWorld; error máximo 9,51e-7." },
    { date: "10 DIC 2026", tone: "codex", title: "Enlace ClipController → DCT verificado", text: "La clave Anim del subclip coincide con __key del DctAnimationAsset; NumKeys=504 y KeyTimes=0…503." },
    { date: "10 DIC 2026", tone: "done", title: "Extracción CBA validada", text: "Los informes registran 4.349/4.349 archivos correctos, sin fallos de extracción." }
  ]
};
