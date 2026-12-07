window.MRSP_ROADMAP_COURSES = window.MRSP_ROADMAP_COURSES || [];
window.MRSP_ROADMAP_COURSES.push(
  {
    id: "autocad-beginners",
    title: "AutoCAD for Beginners",
    level: "Beginner",
    version: "Ver.1.0",
    symbol: "CAD",
    description: "Design robot chassis plates, motor brackets, and competition frames with exact millimeter dimensions.",
    resources: [
      {"label":"Autodesk Student Education Access","type":"License"},
      {"label":"Standard M3 Screw & Motor Hole Sizes","type":"Reference"}
    ],
    modules: [
      {
        id: "cad-m1",
        title: "Module 1: 2D Sketching & Dimensions",
        lessons: [
          {
            id: "cad-1-0",
            code: "1.0",
            title: "Units, Grids & Basic Commands",
            summary: "Set drawing units to Millimeters (mm) and practice LINE (L), RECTANGLE (REC), CIRCLE (C), and TRIM (TR).",
            tip: "Always design robotics parts in millimeters—standard M3 screws use 3.2 mm clearance holes."
          },
          {
            id: "cad-1-1",
            code: "1.1",
            title: "Offsets, Fillets & Mounting Holes",
            summary: "Use OFFSET and FILLET to round sharp chassis corners and place symmetrical mounting slots for motors and battery packs.",
            tip: "Rounded corners prevent acrylic or 3D-printed chassis plates from cracking on impact."
          }
        ]
      },
      {
        id: "cad-m2",
        title: "Module 2: Activity — Mini Sumobot Chassis",
        lessons: [
          {
            id: "cad-2-0",
            type: "activity",
            code: "2.0",
            title: "Hands-On: 10x10 cm Baseplate Draft",
            summary: "Draft a 100 mm x 100 mm Mini Sumobot baseplate with wheel cutouts, two motor bracket holes, and a front scoop mounting edge.",
            tip: "Export as DXF if sending to a laser cutter."
          }
        ]
      }
    ]
  }
);
