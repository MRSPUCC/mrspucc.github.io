window.MRSP_ROADMAP_COURSES = window.MRSP_ROADMAP_COURSES || [];
window.MRSP_ROADMAP_COURSES.push(
  {
    id: "spike-prime",
    title: "SPIKE Prime",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "SP",
    description: "Build and program LEGO SPIKE Prime robots using Scratch Word Blocks, motor ports, and color sensors.",
    resources: [
      {"label":"LEGO Education SPIKE App","type":"Software"},
      {"label":"Line Follower Calibration Guide","type":"Guide"}
    ],
    modules: [
      {
        id: "sp-m1",
        title: "Module 1: Hub, Motors & Sensors",
        lessons: [
          {
            id: "sp-1-0",
            code: "1.0",
            title: "SPIKE Hub & Word Blocks Overview",
            summary: "Connect your Large Hub via USB or Bluetooth and learn the key Scratch block categories: Events, Control, Movement, and Sensors.",
            tip: "Always set your movement motors (e.g., A and B) at the top of your program."
          },
          {
            id: "sp-1-1",
            code: "1.1",
            title: "Calibrating the Color Sensor",
            summary: "Read reflected light intensity (%) over white floor vs. black tape so you can pick a clean threshold (usually around 45–50%).",
            tip: "Mount the color sensor 1–2 studs above the mat for consistent readings."
          }
        ]
      },
      {
        id: "sp-m2",
        title: "Module 2: Project — Line Following Robot",
        lessons: [
          {
            id: "sp-2-0",
            type: "activity",
            code: "2.0",
            title: "Step-by-Step Build & Scratch Logic",
            summary: "Assemble a 2-wheel differential drive base with the color sensor in front. Use a Forever loop + If-Else block to steer left on black and right on white.",
            tip: "Start at 30–40% speed until your robot follows tight curves smoothly, then tune up.",
            codeSnippet: `# Word Blocks Logic:
when program starts
set movement motors to A + B
forever:
  if (reflection < 50%):
    turn left (steer -30)
  else:
    turn right (steer +30)`
          }
        ]
      }
    ]
  }
);
