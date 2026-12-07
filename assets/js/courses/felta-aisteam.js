window.MRSP_ROADMAP_COURSES = window.MRSP_ROADMAP_COURSES || [];
window.MRSP_ROADMAP_COURSES.push(
  {
    id: "felta-aisteam",
    title: "Felta: AI Steam 101S",
    level: "Intermediate",
    version: "Ver.1.0",
    symbol: "AI",
    description: "Set up the Felta / Nashenbot AISTEAM 101S (micro:bit edition), map AI Camera ports, and program AIcode blocks.",
    resources: [
      {"label":"AIcode Desktop Software Guide","type":"Software"},
      {"label":"AISTEAM 101S Port & USB Map","type":"Reference"}
    ],
    modules: [
      {
        id: "ai-m1",
        title: "Module 1: Hardware & Port Mapping",
        lessons: [
          {
            id: "ai-1-0",
            code: "1.0",
            title: "micro:bit & Expansion Hub Setup",
            summary: "Seat the BBC micro:bit firmly into the top edge slot (0 1 2 3V GND) of the gray expansion hub.",
            tip: "Know the 3 USB ports: Hub USB = charging only; AI Camera USB-C = live video/color calibration; micro:bit micro-USB = uploading code via Download."
          },
          {
            id: "ai-1-1",
            code: "1.1",
            title: "AI Camera Port Mapping (P1 vs P2)",
            summary: "Connect the AI Camera flat cable to port P2 on the gray hub—this maps to \"top vision\" in AIcode (\"front vision\" maps to P1).",
            tip: "If the camera feed is blank in code, verify whether you plugged into P1 or P2."
          }
        ]
      },
      {
        id: "ai-m2",
        title: "Module 2: AIcode Blocks & Activity",
        lessons: [
          {
            id: "ai-2-0",
            code: "2.0",
            title: "Main, Repeat, Vision & Motion Blocks",
            summary: "Use Main to start, Repeat (with no number) as a forever loop, Motion -> Ordinary motor (green) for M1/M2, and Interaction for the 5x5 LED matrix.",
            tip: "Vision blocks return oval numbers—place them inside an Operate comparison block before putting them into an If block."
          },
          {
            id: "ai-2-1",
            type: "activity",
            code: "2.1",
            title: "Activity: Color-Tracking AI Bot",
            summary: "Calibrate a target color on the AI Camera over USB-C, then upload an AIcode program to the micro:bit that drives M1/M2 toward the target and shows an arrow on the 5x5 LED.",
            tip: "Test with wheels lifted first to verify M1 and M2 spin forward."
          }
        ]
      }
    ]
  }
);
