/*
 * Estado visible del proyecto. Actualiza este objeto al confirmar nuevos hallazgos.
 * El porcentaje global es una estimación humana del primer clip reproducible,
 * no un conteo automático de archivos ni de líneas de código.
 */
window.UFC_PROGRESS = {
  updatedAt: "2026-12-10",
  overall: 28,
  currentStage: "Analizando REF2",
  currentSummary: "Mimo está recorriendo la tabla REF2 para identificar los registros de tipo y sus nombres. En paralelo, Codex reconstruyó la jerarquía de skeleton_male.skel y comprobó sus matrices para 552 joints.",
  nextStep: "Resolver REF2 y decodificar los descriptores DOF/Data del DCT; luego enlazar esos canales con los nombres y parentales recuperados del SKEL.",
  quickStats: [
    { value: "4.349", label: "CBA extraídos", detail: "validación registrada" },
    { value: "1", label: "Clip → DCT", detail: "enlace confirmado" },
    { value: "552", label: "Joints mapeados", detail: "parentales verificados" }
  ],
  route: [
    { at: 15, short: "BIG4", label: "Extracción", state: "done" },
    { at: 36, short: "CBA", label: "Estructuras", state: "active" },
    { at: 59, short: "DCT", label: "Keyframes", state: "pending" },
    { at: 81, short: "SKEL", label: "Esqueleto", state: "pending" },
    { at: 100, short: "BLENDER", label: "Reproducción", state: "pending" }
  ],
  milestones: [
    {
      number: "01", title: "Extraer y validar los CBA", owner: "Open Code / Mimo", progress: 100, status: "Completado",
      detail: "4.349 de 4.349 archivos validados; 4.253 bloques zstd y 96 raw."
    },
    {
      number: "02", title: "Entender los registros y enlazar el clip", owner: "Open Code + Codex", progress: 65, status: "En curso",
      detail: "Estructura GD.REF2/DAT2, nombre de secuencia, ClipController y referencia al DCT ya observados."
    },
    {
      number: "03", title: "Decodificar los canales de movimiento", owner: "Open Code + Codex", progress: 10, status: "Pendiente",
      detail: "Conteo y KeyTimes identificados; falta interpretar descriptores DOF y el payload Data."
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
    { tag: "DCT", title: "504 tiempos de clave", text: "NumKeys=504 y KeyTimes contiene los valores 0–503 en el clip inspeccionado." },
    { tag: "SKEL", title: "Jerarquía del esqueleto reconstruida", text: "Los 552 joints tienen parentales; sus matrices world coinciden con la composición local × padre con error máximo 9,51e-7." }
  ],
  timeline: [
    { date: "10 DIC 2026", tone: "codex", title: "Jerarquía de skeleton_male.skel reconstruida", text: "Parseo recursivo de 618 nodos. Los world matrices de los 552 joints coinciden con local × parentWorld; error máximo 9,51e-7." },
    { date: "10 DIC 2026", tone: "active", title: "Mimo continúa con la tabla REF2", text: "La captura reciente muestra el análisis de nameOffset/nameLen y la búsqueda de los registros de tipo." },
    { date: "10 DIC 2026", tone: "codex", title: "Enlace ClipController → DCT verificado", text: "La clave Anim del subclip coincide con __key del DctAnimationAsset; NumKeys=504 y KeyTimes=0…503." },
    { date: "10 DIC 2026", tone: "done", title: "Extracción CBA validada", text: "Los informes registran 4.349/4.349 archivos correctos, sin fallos de extracción." }
  ]
};
