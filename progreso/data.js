/*
 * Estado visible del proyecto. Actualiza este objeto al confirmar nuevos hallazgos.
 * El porcentaje global es una estimación humana del primer clip reproducible,
 * no un conteo automático de archivos ni de líneas de código.
 */
window.UFC_PROGRESS = {
  updatedAt: "2026-12-10",
  overall: 39,
  currentStage: "VBR listo para cruce con SKEL",
  currentSummary: "El barrido de 2.920 DCT encontró que todos usan FaceposerDSL. Para el cuerpo, el clip seq_ufc2_pres_038_pacing_os_stand_neutral ofrece un VBR de 134 cuadros; sus slots incluyen nombres que coinciden con 84 joints del SKEL. El orden de los 116 IDs DOF aún no está resuelto.",
  nextStep: "Open Code está con el codec VBR. El siguiente cruce es resolver sus 116 ChannelToDofIds contra slots q/t, validar los canales activos en el SKEL y reproducir el clip en Blender.",
  quickStats: [
    { value: "4.349", label: "CBA extraídos", detail: "validación registrada" },
    { value: "2.920", label: "DCT clasificados", detail: "todos FaceposerDSL" },
    { value: "84", label: "Joints por nombre", detail: "slots del VBR vs SKEL" }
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
      number: "03", title: "Decodificar los canales de movimiento", owner: "Open Code + Codex", progress: 55, status: "En curso",
      detail: "Data DCT produce vectores en dos clips, pero el corpus DCT es facial. Open Code analiza el VBR elegido para el primer movimiento corporal."
    },
    {
      number: "04", title: "Relacionar canales con el esqueleto", owner: "Codex", progress: 52, status: "En curso",
      detail: "Jerarquía de 552 joints confirmada. En el VBR neutral, 848 slots nombrados coinciden con 84 joints distintos; falta identificar cuáles 116 IDs están activos y su orden."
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
    { tag: "DCT", title: "DCT del corpus identificado como facial", text: "Los 2.920 DctAnimationAsset usan FaceposerDSL → Faceposer. ChannelToDofIds coincide con NumFloat en 2.916; cuatro referencias no aparecen en ufc.cba." },
    { tag: "VBR", title: "Muestra neutral seleccionada para el cuerpo", text: "seq_ufc2_pres_038_pacing_os_stand_neutral enlaza a un VBR de 134 cuadros: 29 canales quaternion, 9 vector3 y 3 float, bajo AnimRigDSL." },
    { tag: "SKEL", title: "Slots VBR cotejados por nombre con el SKEL", text: "El cruce recursivo registra 3.387 slots; 848 entradas comparten nombre base con 84 joints. Esto es evidencia de rig, aún no mapea los 116 IDs a canales." },
    { tag: "SKEL", title: "Jerarquía del esqueleto reconstruida", text: "Los 552 joints tienen parentales; sus matrices world coinciden con la composición local × padre con error máximo 9,51e-7." }
  ],
  timeline: [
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
