// JU CSE syllabus (effective 2018-19), Level 1, Term 1
// topics: [title, description]
const level1Term1 = [
  {
    code: "CSE 100", name: "Viva-Voce", credit: 1, hours: null,
    description: "Oral examination on all courses of the semester, to build confidence in facing a viva board.",
    topics: [["Oral Examination", "Covers all courses of first year first semester."]],
    books: ["Reading materials provided by the course teachers"]
  },
  {
    code: "MATH 101", name: "Mathematics I (Matrix, Differential Calculus and Coordinate Geometry)", credit: 3, hours: 39,
    description: "Matrices for solving linear equations, differential calculus for rates of change, and coordinate geometry.",
    topics: [
      ["Matrices", "Definition, types and algebra of matrices; adjoint and inverse; elementary transformations; matrix polynomials; Cayley-Hamilton theorem; rank and nullity; normal and canonical forms; linear equations; eigenvalues and eigenvectors."],
      ["Basic Differentiation", "Functions and models; domain and range; linear and nonlinear functions; curve fitting; limits and continuity; rates of change; difference quotients; power, sum, product, quotient and chain rules; higher-order derivatives."],
      ["Application of Differentiation", "Maxima and minima using first and second derivatives; graph sketching and asymptotes; business and economics applications; marginals and differentials; implicit differentiation; related rates."],
      ["Exponential and Logarithmic Differentiation", "Exponential and logarithmic functions; growth and decay models; derivatives of aˣ and logₐx; economics applications."],
      ["2D Coordinate Geometry I", "Transformation of coordinates; simplifying equations of curves; pair of straight lines; homogeneous and general second degree equations; angle between lines."],
      ["2D Coordinate Geometry II", "Circles and systems of circles; tangents and normals; chord of contact; orthogonal circles; radical axis; parametric coordinates."],
      ["3D Coordinate Geometry", "Rectangular coordinates; direction cosines; planes and straight lines; sphere; central conicoids, cones and cylinders."]
    ],
    books: [
      "Calculus and Its Applications - Bittinger, Ellenbogen, Surgent",
      "Textbook of Differential Calculus - Ahsan Akhtar, Sabiha Ahsan",
      "Golden Coordinate Geometry - N. P. Bali"
    ]
  },
  {
    code: "ENG 103", name: "Communicative English", credit: 3, hours: 39,
    description: "Improves grammar, vocabulary, reading, writing, speaking and listening skills.",
    topics: [
      ["Vocabulary", "Clues to word meaning; prefixes, suffixes and roots; expanding vocabulary; borrowing; compounds and derivatives."],
      ["Grammar", "Clause structure; nouns, pronouns, verbs and modifiers; tense, voice, mood and agreement; conjunctions and prepositions; remedial grammar."],
      ["Speaking", "Body language; questions, requests and instructions; introductions and thanks; everyday situations; expressing ability, possibility, necessity and comparison."],
      ["Reading", "Skimming, comprehension, interpretation, eye movement, chunking, speed reading and SQ3R."],
      ["Writing", "Spelling and punctuation; organizing paragraphs, essays and letters; official correspondence, job application and CV."],
      ["Listening", "Hearing vs listening; types of listening; active listening; barriers; negotiation skills; audio-visual practice."],
      ["Creativity and Interpersonal Skills", "Creativity and mind-mapping; team and conflict management; group discussions; interview preparation."]
    ],
    books: [
      "Communication Skills for Engineers - Sunita Mishra, C. Muralikrishna",
      "Applied English Grammar & Composition - P. C. Das",
      "How to Speak and Write Correctly - Joseph Devlin",
      "English Skills with Readings - John Langan, Zoe Albright"
    ]
  },
  {
    code: "CSE 105", name: "Structured Programming", credit: 3, hours: 39,
    description: "Algorithmic thinking, problem solving and structured program design using C.",
    topics: [
      ["Language Fundamentals", "History and features of C; program structure; Hello World; development environment."],
      ["Variables, Data Types and Operators", "Variables, constants, input, comments; all operator types; expressions; type conversion; precedence and associativity."],
      ["Program Control Statements", "if-else, nested if, switch; for, while, do-while, nested loops; break and continue."],
      ["Functions", "Prototypes, recursion, parameters and arguments, scope rules, storage classes."],
      ["Arrays and Pointers", "One and multi-dimensional arrays; strings; pointer basics, expressions and pointer arrays."],
      ["User Defined Types and I/O", "Structures, unions, enumerations; formatted I/O; file access; variable arguments; command line parameters; error handling; graphics; linking; library functions."],
      ["Memory and Preprocessor", "Dynamic memory allocation, linked lists, macros, file inclusion, compiler directives."]
    ],
    books: [
      "Teach Yourself C - Herbert Schildt",
      "Programming in ANSI C - E. Balagurusamy",
      "C: The Complete Reference - Herbert Schildt",
      "C How to Program - Paul Deitel, Harvey Deitel"
    ]
  },
  {
    code: "CSE 106", name: "Structured Programming Laboratory", credit: 1, hours: 26,
    description: "Hands-on practice of structured programming in C.",
    topics: [
      ["Introduction", "Code::Blocks, Dev-C++ or Visual C++; writing, compiling and running a C program."],
      ["Variables and Operators I", ""], ["Variables and Operators II", ""],
      ["I/O and Conditional Statements", ""], ["Looping Statements", ""],
      ["Arrays and Strings", ""], ["Searching and Sorting", ""],
      ["User-defined Functions", ""], ["Recursion", ""], ["Pointers", ""],
      ["Structures, Unions and Files", ""],
      ["Dynamic Memory and Linked Lists", ""], ["Graphics Programming", ""]
    ],
    books: [],
    requirements: ["Hardware: Core i5, 1.8 GHz, 4 GB RAM, 500 MB disk space", "Software: Code::Blocks / Microsoft Visual Studio Community"]
  },
  {
    code: "CSE 107", name: "Electrical Circuits", credit: 3, hours: 39,
    description: "Introduction to circuit theory and design of simple analog circuits.",
    topics: [
      ["Network Sources and Analysis", "Voltage and current sources; open and short circuits; mesh and nodal analysis; star-delta conversion."],
      ["Basic Passive Elements", "R, L, C in series and parallel; capacitive and R-L transients; charging, discharging and decay."],
      ["Network Theorems I", "Superposition, Thevenin and Norton theorems."],
      ["Network Theorems II", "Maximum power transfer, Millman, substitution and reciprocity theorems."],
      ["AC Part I", "Generation of AC; sine wave; phase and phasors; average and RMS values."],
      ["AC Part II", "R, L, C response; frequency response; resonance; power factor; complex numbers; active and reactive power; quality factor; selectivity."],
      ["Transformer", "Construction; no-load and on-load; emf equation; phasor diagram; equivalent circuits; losses and efficiency."]
    ],
    books: [
      "Introductory Circuit Analysis - R. L. Boylestad",
      "Alternating Current Circuits - Kerchner, Corcoran",
      "Electrical Circuits: An Introduction - Smith, Alley",
      "Electric Machines - Kothari, Nagrath"
    ]
  },
  {
    code: "CSE 108", name: "Electrical Circuits Laboratory", credit: 1, hours: 26,
    description: "Practical use of circuit elements and lab equipment, and lab report writing.",
    topics: [
      ["Lab Components and Equipment", ""], ["DC Voltage and Current Measurement", ""],
      ["Computer Analysis of Circuits", "Using OrCAD."], ["Instrument Characteristics", ""],
      ["Δ/Y Conversion and Wheatstone Bridge", ""], ["Network Theorems I", ""],
      ["Network Theorems II", ""], ["Digital Oscilloscope", ""], ["RC and RL Circuits", ""]
    ],
    books: [],
    requirements: ["Hardware: Ammeter, voltmeter, oscilloscope, power supply, PCs, resistors, capacitors, inductors, transformers", "Software: OrCAD"]
  },
  {
    code: "PHY 109", name: "Physics", credit: 3, hours: 39,
    description: "Introduction to electricity, magnetism and optics.",
    topics: [
      ["Charge, Electric Field and Gauss's Law I", "Electrostatics; induction and charge density; Coulomb's law; field strength; point charge in a field."],
      ["Charge, Electric Field and Gauss's Law II", "Dipoles; flux; Gauss's law; potential and potential energy; capacitance; dielectrics; energy stored in a field."],
      ["Current, Circuits and Measurements I", "Ohm's law; emf; Kirchhoff's laws; Wheatstone bridge; single and multi loop, RC and RL circuits."],
      ["Current, Circuits and Measurements II", "Potentiometer, galvanometer, ammeter, voltmeter, multimeter, wattmeter, energy meter; electrical measurements."],
      ["Magnetic Field and Force on Current", "Field strength; force on current; Ampere, Biot-Savart, Faraday and Lenz laws; Fleming's rules."],
      ["Magnetic Properties of Matter", "Dia, para and ferromagnetism; self and mutual inductance; energy in magnetic field; hysteresis and eddy current losses."],
      ["Optics", "Refraction, total internal reflection, dispersion, interference, holography, diffraction, polarization."]
    ],
    books: [
      "Physics Part II - Halliday, Resnick",
      "Electricity and Magnetism - Purcell, Morin",
      "Introduction to Modern Optics - Grant R. Fowles",
      "Electricity, Magnetism, and Light - Wayne M. Saslow"
    ]
  },
  {
    code: "URP 112", name: "Computer Aided Engineering Drawing Laboratory", credit: 1, hours: 26,
    description: "Producing 2D and 3D engineering drawings with AutoCAD.",
    topics: [
      ["AutoCAD Environment", "Toolbars, menus, working modes, basic commands."],
      ["Addressing Schemes", "Using them with different commands."],
      ["Basic Objects", "Circle, donut, rectangle, arc, ellipse, polygon."],
      ["Duplicate and Modify", "Array, offset, trim, break, chamfer, fillet."],
      ["Drawing Tools", "Mirror, hatch, linetype, object snap, zoom, text."],
      ["Isometric Drawing", "Isometric objects and settings."],
      ["Dimensions", "Aligned, radius, diameter, angular, leaders; scales."],
      ["Editing Properties", "Dimension styles, stretch, extend."],
      ["3D Drawing", "Views, solids, extrude, revolve."]
    ],
    books: [],
    requirements: ["Hardware: PCs", "Software: AutoCAD"]
  }
];