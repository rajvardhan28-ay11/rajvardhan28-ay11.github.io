// Edit this file to update your portfolio. See README.md for examples.
const profile = {
  name: 'Rajvardhan Singh',
  intro: 'I’m an engineering student focused on real-time firmware, digital design and robot perception. At Team Ojas Racing, I lead perception and serve as Electrical Principal Engineer.',
  education: 'Electronics & Communication Engineering, VIT Vellore',
  email: 'rajvardhansingh469@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rajvardhan-singh-8b68a2306/',
  github: 'https://github.com/rajvardhan28-ay11',
  github2: 'https://github.com/rajvardhansingh25',
  documents: [
    ['Embedded systems résumé', 'Rajvardhan_Singh_Resume.pdf'],
    ['VLSI résumé', 'Rajvardhan_Singh_VLSI_Resume.pdf']
  ]
};

// Each field has its own page and colour on the skills map.
const fields = [
  {id:'embedded', name:'Embedded Systems', color:'#b43b33', image:'board.webp',
   subtitle:'Firmware & electronics', label:'Embedded',
   summary:'I write real-time firmware in C and C++ for STM32 and ESP32 using FreeRTOS. I’m just as comfortable bringing up a new board and tracing a fault across CAN, SPI or UART.',
   groups:[
    ['Controllers','ecu','STM32H723','STM32H743','ESP32','Arduino','Raspberry Pi'],
    ['Firmware','ecu','Embedded C','Embedded C++','FreeRTOS','STM32CubeIDE','STM32CubeMX','Arduino IDE'],
    ['Interfaces','bms','CAN','FDCAN','CAN IDs','SPI','UART','I²C'],
    ['Electronics','ojas','KiCad','Altium Designer','Multisim','PCB layout','SMD soldering','Board bring-up'],
    ['Vehicle systems','ojas','ECU integration','BAMOCAR states','BMS','SOC','SOH','TSAL testing','Power distribution']
   ]},
  {id:'vlsi',name:'VLSI',color:'#264abc',image:'chip.webp',
   subtitle:'RTL & physical design',label:'VLSI',
   summary:'I write Verilog RTL and testbenches, then check the waveforms in Cadence Xcelium. I use Genus for synthesis and Innovus for physical design, with a particular interest in timing analysis.',
   groups:[
    ['RTL design','cnn','Verilog HDL','Combinational logic','Sequential logic','FSMs','Datapath design','Parallel MAC'],
    ['Verification','traffic','Testbenches','Waveform analysis','Icarus Verilog','GTKWave','ModelSim'],
    ['Cadence','timing','Xcelium','SimVision','Genus','Innovus'],
    ['EDA tools','timing','Yosys','OpenROAD','OpenSTA','Quartus Prime'],
    ['ASIC flow','timing','Synthesis','Floorplanning','Clock tree synthesis','Place & route','Static timing analysis','Setup & hold']
   ]},
  {id:'robotics',name:'Robotics',color:'#007768',image:'rover.webp',
   subtitle:'Perception & navigation',label:'Robotics',
   summary:'As Perception Lead at Team Ojas Racing, I focus on how robots sense their surroundings and find their way. I work with OpenCV for vision, ROS 2 for SLAM and navigation, and Gazebo for simulation.',
   groups:[
    ['ROS & simulation','robotics','ROS 2 Humble','ROS 2 Jazzy','Gazebo','RViz','URDF','Xacro'],
    ['Autonomy','robotics','SLAM','Navigation','Mapping','Localisation'],
    ['Perception','gesture','OpenCV','MediaPipe','Computer vision','Gesture tracking'],
    ['Control','line','PID control','IR sensor arrays','Motor control','Fusion 360'],
    ['Programming','gesture','Python','C','C++','MATLAB'],
    ['Signal processing','eog','EOG','EMG','EEG','FFT','RMS','Signal filtering','Leave-one-subject-out validation']
   ]}
];

// A project appears automatically in the gallery and gets its own page.
// Use a unique lowercase id. Figure options are shown in README.md.
const projects = [
 {id:'ojas',field:'embedded',title:'Formula Student EV',tech:'Team Ojas Racing · CAN · BAMOCAR',figure:'can',
  repo:"rajvardhan28-ay11/Rear_ECU_H723",
  repoLabel:"Rear ECU on GitHub",
  metric:["Electrical Principal Engineer", "Perception Lead"],
  files:[
   ["CAN message handling", "Core/Src/can_status.c"],
   ["Activation states", "Core/Src/enable_logic.c"]
  ],
  summary:"I coordinate the electronics that let our Formula Student EV share battery data, respond to the driver and bring the motor controller online.",
  notes:[
   ["Agreeing on a message", "As Electrical Principal Engineer and Perception Lead, I work with the teams responsible for sensors, firmware and the driver display. For each CAN message, I define which controller sends it, the identifier it uses and how receivers interpret the bytes."],
   ["Following a drive request", "A Ready-to-Drive request reaches the rear ECU over CAN. I mapped the BAMOCAR motor controller’s states against the enable signals so we could compare the requested state with what the controller actually reported."],
   ["Finding integration faults", "During bring-up, I check for a message at the sending ECU, compare it with what arrives on the bus and inspect the receiving controller’s response. This helps separate a wiring or communication issue from a state-machine issue."],
   ["What the code covers", "The linked repository covers my STM32H723 rear ECU work. The CAN status handler and enable logic show where communication meets the startup sequence."]
  ]},
 {id:'timing',field:'vlsi',title:'ML for static timing analysis',tech:'Verilog · OpenROAD · Python',figure:'timing',
  repo:"rajvardhan28-ay11/ml-assisted-static-timing-analysis",
  metric:["424 paths", "98.35% accuracy", "4.265 ps MAE"],
  files:[
   ["Build the path dataset", "scripts/build_sta_dataset.py"],
   ["Train the models", "scripts/train_ml_improved.py"],
   ["Check critical paths", "scripts/evaluate_critical_paths.py"]
  ],
  summary:"Can a model flag paths that miss their timing targets? I compared its predictions with OpenSTA across four digital designs.",
  media:[
   {src:'assets/vlsi/actual-vs-predicted.png',alt:'OpenSTA measured slack compared with machine-learning predictions',caption:'Predicted slack tracks OpenSTA results across 424 timing paths.'},
   {src:'assets/vlsi/critical-path-confusion-matrix.png',alt:'Critical path classification confusion matrix',caption:'Critical-path screening: 312 true positives, 105 true negatives, 7 total classification errors.'},
   {src:'assets/vlsi/prediction-error-distribution.png',alt:'Histogram of slack prediction error in picoseconds',caption:'Prediction error distribution around zero picoseconds.'},
   {src:'assets/vlsi/baseline-worst-slack.png',alt:'Baseline worst negative slack comparison for ALU, multiplier, comparator and FIR filter',caption:'Baseline worst negative slack across four implemented designs.'},
   {src:'assets/vlsi/openroad-multiplier.png',alt:'OpenROAD physical design view of the multiplier',caption:'Multiplier placement and routing in OpenROAD.'},
   {src:'assets/vlsi/openroad-fir-filter.png',alt:'OpenROAD physical design view of the FIR filter',caption:'FIR filter physical implementation in OpenROAD.'},
   {src:'assets/vlsi/openroad-alu.png',alt:'OpenROAD physical design view of the ALU',caption:'ALU physical implementation in OpenROAD.'},
   {src:'assets/vlsi/openroad-routing.png',alt:'OpenROAD detailed routing view',caption:'Detailed routing view from the physical-design flow.'}
  ],
  notes:[
   ["What a timing violation means", "Slack is the time left before a signal must arrive. A path with −10 ps of slack arrives 10 picoseconds late. I used the sign of predicted slack to decide which paths to flag."],
   ["Building the dataset", "I simulated an 8-bit ALU, multiplier, comparator and four-tap FIR filter, then used Yosys for synthesis and OpenROAD for physical design. Five clock periods and three utilisation settings gave 60 configurations. I kept the 48 successful runs and excluded the 12 failed runs from training."],
   ["Testing on unseen configurations", "I kept paths from each physical configuration together during cross-validation. Linear regression gave the lowest mean absolute error at 4.265 ps, compared with 4.615 ps for XGBoost and 7.670 ps for random forest."],
   ["Where the model missed", "Of 424 paths, the model correctly flagged 312 critical paths and cleared 105 others. It missed four critical paths and raised three false alarms. I use these predictions to prioritise inspection and OpenSTA to check timing."]
  ]},
 {id:'gesture',field:'robotics',title:'Gesture-controlled car',tech:'OpenCV · MediaPipe · ESP32',figure:'hand',
  repo:"rajvardhansingh25/Gesture-Controlled-Car",
  metric:["5 commands", "Webcam input", "Wi-Fi via UDP"],
  files:[
   ["Hand tracking and UDP", "gs.py"],
   ["ESP32 motor commands", "Gesture_controlled_car.ino"]
  ],
  summary:"I turned a webcam into a wireless controller. A laptop recognises five hand gestures and sends movement commands to an ESP32 over Wi-Fi.",
  notes:[
   ["Recognising a gesture", "I used OpenCV to read each frame and MediaPipe to locate the hand joints. Python checks which fingers are extended. Two raised fingers signal forward motion, an open palm signals backward motion and a closed fist stops the motors."],
   ["Sending only the decision", "The laptop handles the image processing. It sends a short command over UDP whenever the gesture changes, then repeats a held command at roughly 200 ms intervals. The ESP32 never needs to process a video frame."],
   ["Turning a command into motion", "The ESP32 listens for UDP packets and selects a motor routine. Try the hand poses above to compare the command strings with the motor functions in the Arduino sketch."]
  ]},
 {id:'ecu',field:'embedded',title:'Rear ECU firmware',tech:'STM32H723 · FDCAN · C',figure:'board',
  repo:"rajvardhan28-ay11/Rear_ECU_H723",
  second:"rajvardhansingh25/Rear_ECU",
  metric:["STM32H723", "3 states", "500 ms delay"],
  files:[
   ["Enable state machine", "Core/Src/enable_logic.c"],
   ["CAN status flags", "Core/Src/can_status.c"],
   ["FDCAN2 callback", "Core/Src/main.c"]
  ],
  summary:"I wrote the STM32H723 firmware that checks the driver’s request and sequences two enable outputs for our Formula Student motor controller.",
  notes:[
   ["Reading the inputs", "The ECU reads the tractive system master switch (TSMS) and brake/interlock input (BTB) on GPIO pins. An FDCAN2 callback passes shutdown status and Ready-to-Drive requests to the CAN message handler."],
   ["Sequencing the outputs", "The state machine starts with both outputs off. Once the startup inputs are present, it asserts RFE and records the system tick. It checks elapsed time on each update and asserts RUN after 500 ms without blocking the main loop."],
   ["Checking state changes", "The BTB input can clear both outputs on any update. In the published version, the other three conditions are checked in OFF and RUN. Changes to those conditions during the delay are a separate case to verify before vehicle use."]
  ]},
 {id:'hmi',field:'embedded',title:'CAN / SPI / UART vehicle HMI',tech:'STM32H7 · ESP32 · Nextion',figure:'board',
  demoSource:"demos/hmi.js",
  metric:["CAN input", "SPI bridge", "UART display"],
  summary:"I connected the vehicle’s CAN network to a Nextion dashboard so the driver could read telemetry without a laptop.",
  notes:[
   ["Reading the vehicle network", "I used the STM32H7’s FDCAN interface to receive vehicle messages. The firmware identifies each frame and extracts the values the dashboard needs, such as battery charge."],
   ["Moving the data between processors", "I passed telemetry from the STM32H7 to an ESP32 over SPI. The ESP32 handles the display protocol, so a change to a screen field stays separate from the CAN decoder."],
   ["Updating the screen", "The ESP32 formats a Nextion command and sends it over UART. For a missing reading, I can compare the decoded CAN value, the SPI data and the final display command to locate the break."],
   ["Try the SPI demo", "Toggle a bit above. The orange trace changes along with the hexadecimal byte. Each white dot marks a rising clock edge where the receiver samples a bit. This example illustrates one SPI transfer using a simulated byte."]
  ]},
 {id:'mpp',field:'embedded',title:'Honda Mobile Power Pack CAN system',tech:'STM32 · CAN · BMS · SOC / SOH',figure:'battery',
  repo:"rajvardhan28-ay11/4_MPP",
  metric:["Up to 4 packs", "STM32H523", "CAN to UART"],
  files:[
   ["Decode CAN messages", "Core/Src/can.c"],
   ["Assign IDs and print readings", "Core/Src/main.c"],
   ["Battery data structure", "Core/Inc/data.h"]
  ],
  summary:"During my Electrifuel internship, I wrote STM32 firmware to identify up to four Honda Mobile Power Packs and display each pack’s battery data separately.",
  notes:[
   ["Keeping the packs separate", "Several battery packs can share one CAN bus. I worked on the ID assignment sequence so the controller could associate each incoming message with the correct pack."],
   ["Decoding a reading", "The receive callback uses the CAN identifier to select a battery record. For example, it combines two data bytes into relative state of charge. The display code divides the raw value by 100 to obtain a percentage."],
   ["Checking the output", "I used UART to inspect each pack’s voltage, current, temperature limits, remaining capacity and health. Seeing the pack ID alongside those values helped me trace a bad reading back to a particular message."],
   ["Reported and calculated values", "Here the pack reports its own state of charge and state of health. In the separate BMS energy-state firmware, I worked on estimating those values from current, elapsed time and cycle count."]
  ]},
 {id:'cnn',field:'vlsi',title:'FPGA CNN accelerator',tech:'Verilog · RTL · MAC',figure:'cnn',
  repo:"rajvardhan28-ay11/FPGA-CNN-Digit-Recognition",
  metric:["8-bit model", "96.94% holdout accuracy", "14 test frames"],
  files:[
   ["Top-level RTL", "rtl/cnn_top.v"],
   ["Self-checking testbench", "tb/testbench.v"],
   ["Accuracy report", "reports/accuracy.txt"]
  ],
  summary:"I designed a Verilog accelerator that reads a handwritten digit one pixel at a time and scores all ten possible digits using integer arithmetic.",
  notes:[
   ["Reusing pixels", "A 28 × 28 image arrives as 784 pixels. A line buffer retains the preceding rows so each new pixel can complete a 3 × 3 window. This produces 676 valid windows per image."],
   ["From edges to a digit", "Four filters operate on each window in parallel. I clamp the activations to eight bits and keep the maximum in each 2 × 2 region. That leaves four 13 × 13 maps. Ten parallel accumulators score the digits, and the largest score selects the answer."],
   ["Measuring quantisation error", "The integer reference model correctly classified 349 of 360 held-out images, compared with 350 for floating point. The two versions agreed on 359 predictions. Try the digit buttons above to see the input and the four pooled maps."],
   ["Checking the RTL", "I compared the Python reference and streaming models on 14 test frames. The Verilog testbench checks intermediate windows, pooled values and every class score. The reported accuracy comes from the software model. Hardware timing and board performance remain separate tests."]
  ]},
 {id:'line',field:'robotics',title:'High-speed line follower',tech:'ESP32 · PID · KTIR0711S',figure:'line',
  demoSource:"demos/line.js",
  metric:["Infrared array", "ESP32", "PID steering"],
  summary:"I built an ESP32 robot that follows a track by measuring how far the line has moved from the centre of its infrared sensor array.",
  notes:[
   ["Measuring position", "The KTIR0711S sensors respond to changes in reflected infrared light. I use the pattern across the array to estimate whether the line is left of centre, right of centre or directly underneath the robot."],
   ["Steering through a bend", "The proportional term responds to the current offset, the integral term accumulates persistent bias and the derivative term responds to rapid changes. I use the correction to drive the wheels at different speeds."],
   ["Try a steering correction", "Move the line in the demo. When the line moves left, the left wheel slows and the right wheel speeds up. The demo isolates the proportional response so the direction of each correction is easy to see. The wheel speeds are illustrative."]
  ]},
 {id:'emg',field:'embedded',title:'Muscle fatigue monitor',tech:'ESP32 · Python · Chart.js',figure:'wave',
  repo:"rajvardhan28-ay11/EMG-Fatigue-Muscle-Detector",
  second:"rajvardhansingh25/EMG-Fatigue-Muscle-Detector",
  metric:["1 kHz sampling", "256 samples per block", "FFT analysis"],
  files:[
   ["ESP32 signal processing", "Phase3_FinalCode/sketch_mar1a.ino"],
   ["Serial bridge", "Dahsboard/bridge.py"],
   ["Live dashboard", "Dahsboard/dashboard.html"]
  ],
  summary:"I built an ESP32 monitor that compares the strength of a muscle signal with changes in its frequency content during a contraction.",
  notes:[
   ["Sampling muscle activity", "The ESP32 samples the EMG signal at 1 kHz. For each block of 256 readings, I remove the mean and compute the root mean square amplitude to track how strong the activity is."],
   ["Comparing with a baseline", "I apply a Hamming window and a fast Fourier transform to the signal before rectification. The firmware compares the median frequency with a relaxed baseline. It flags a drop greater than 15% only when the amplitude also clears an activity threshold."],
   ["Displaying the result", "A Python bridge reads the serial stream and serves the values to a browser dashboard. Plotting amplitude beside the frequency shift makes it easier to inspect why the prototype raised a flag."]
  ]},
 {id:'traffic',field:'vlsi',title:'Three-way traffic controller',tech:'Verilog · Finite state machine',figure:'lights',
  repo:"rajvardhan28-ay11/Verilog-Traffic-Control-FSM",
  metric:["6 states", "4 signal groups", "23 LUTs"],
  files:[
   ["Controller RTL", "Traffic-Light-Controller-using-Verilog-master/Verilog code"],
   ["Simulation testbench", "Traffic-Light-Controller-using-Verilog-master/Verilog testbench"]
  ],
  summary:"I designed a six-state Verilog controller to coordinate two main-road signals, a turning lane and a side road at a T-junction.",
  media:[{src:'assets/robotics/traffic-light-system-design.png',alt:'Hand-drawn T-junction traffic-light system design',caption:'The original T-junction state plan used to map the signal sequence.'}],
  notes:[
   ["Mapping the junction", "M1 and M2 represent the main road, MT the turn lane and S the side road. I assigned each group a three-bit output for red, yellow and green. Each state sets all four outputs together."],
   ["Following one cycle", "In S1 both through signals are green. M2 changes to yellow in S2, then the turn lane opens in S3. M1 and the turn lane change to yellow in S4. The side road receives green in S5 and yellow in S6 before the cycle repeats."],
   ["Checking the sequence", "The testbench drives the clock and reset so I can inspect the transitions in the waveform. The buttons above step through the output patterns independently of the counter. Vivado reported 23 LUTs, six flip-flops and 14 I/O pins for this design."]
  ]},
 {id:'bms',field:'embedded',title:'Battery monitoring firmware',tech:'STM32 · SPI · BMS',figure:'battery',
  repo:"rajvardhan28-ay11/soc_soh_int",
  entry:"Core/Src/afe_bridge.c",
  metric:["STM32H723", "SPI readout", "500 ms test loop"],
  files:[
   ["Cell readings", "Core/Src/afe_bridge.c"],
   ["Fault handling", "Core/Src/bms.c"],
   ["Bench test loop", "Core/Src/main.c"]
  ],
  summary:"I wrote STM32 firmware to read individual cell voltages, check the battery monitor’s response and report faults during bench testing.",
  notes:[
   ["Reading the cell monitor", "I used SPI to configure the battery monitor, start a voltage conversion and read the register groups. The interface checks the returned packet for communication errors before passing readings to the BMS."],
   ["Separating faults", "A communication error and a cell voltage outside its limits need different checks. I keep the monitor error status alongside the individual cell values, pack voltage and fault flags in the serial output."],
   ["Checking a bench reading", "The test loop prints the first three cell voltages, pack total and fault bits every 500 ms. This lets me compare a suspect channel with the rest of the pack and see whether a fault repeats."],
   ["Where this fits", "This part of the shared BMS repository covers measurement and fault handling. The energy-state module uses those readings to track charge and health. The bench configuration leaves the current input at zero."]
  ]},
 {id:'iso-bms',field:'embedded',title:'isoSPI BMS energy-state firmware',tech:'STM32 · isoSPI · SOC / SOH',figure:'battery',
  repo:"rajvardhan28-ay11/soc_soh_int",
  entry:"Core/Src/energystate.c",
  metric:["Stack voltage", "Coulomb counting", "Cycle-based health"],
  files:[
   ["Charge and health functions", "Core/Src/energystate.c"],
   ["Update loop", "Core/Src/bms.c"],
   ["Bench configuration", "Core/Inc/config.h"]
  ],
  summary:"I developed the part of the battery firmware that tracks charge moving into and out of a pack and estimates how much usable capacity remains.",
  notes:[
   ["From cells to a stack", "I group cell voltages by stack and sum them. This gives the energy calculation a voltage total while keeping the individual readings available for fault checks."],
   ["Counting charge", "Current multiplied by elapsed time tells me how much charge moved. I track charge and discharge separately in amp-hours and combine those amounts with voltage to track energy in watt-hours."],
   ["Estimating charge and health", "State of charge compares remaining charge with estimated full capacity. The current state-of-health model reduces capacity by one percentage point per 65 cycles, with an 80% floor. This is a cycle-based approximation of ageing."],
   ["What the bench can verify", "The public test configuration feeds zero current into the estimator. It demonstrates the idle calculation. Validating charge and discharge accuracy still requires measured current over a complete cycle."]
  ]},
 {id:'eog',field:'robotics',title:'Personalized EOG gaze estimation',tech:'EOG · Signal processing · Machine learning',figure:'eog',
  demoSource:"demos/eog.js",
  metric:["1,800 trials", "6 participants", "20 targets"],
  summary:"I estimated where a person was looking from electrical signals around the eyes, then tested how much a short personal calibration reduced the error.",
  notes:[
   ["Preparing the recordings", "I extracted 300 eye movements from each of six participants. I filtered slow baseline drift and resampled every trial into 256 samples on each of two channels, one horizontal and one vertical."],
   ["Testing a new person", "I trained a random forest on five participants and tested it on the sixth, rotating through all six. Before calibration, the mean absolute error was 3.265° horizontally and 2.167° vertically."],
   ["Calibrating with 20 targets", "Using a fixed grid of 20 gaze targets reduced the average errors to 2.283° and 1.814°. Switch between the two views above to see which axis benefited more. Smaller values mean the estimate landed closer to the target."],
   ["Limits of the study", "The evaluation covers six people, and errors vary by participant. I also explored a CNN on one held-out participant, so I report the random forest results for the full comparison."]
  ]},
 {id:'eeg',field:'embedded',title:'Brain–computer interface',tech:'Arduino · EEG · Python',figure:'brain',
  repo:"rajvardhan28-ay11/BCI-project-EEG",
  metric:["512-sample windows", "SVM classifier", "2 key commands"],
  files:[
   ["Arduino acquisition", "signal/signal.ino"],
   ["Model training", "Prediction.ipynb"],
   ["Live game input", "prediction.py"]
  ],
  summary:"I adapted an EEG game controller that converts a short window of brainwave data into one of two keyboard inputs.",
  notes:[
   ["Recording two states", "A BioAmp EXG Pill picks up the electrical signal and an Arduino streams it to Python over USB. I used recordings labelled relaxed and attentive to train a support vector machine."],
   ["Extracting features", "The live program processes 512 samples at a time. It filters the signal, measures the energy in the delta, theta, alpha and beta bands and scales the features before classification."],
   ["Controlling the game", "The classifier maps relaxed to Space and attentive to W. Python holds the selected key for one second and releases it. The on-screen class output lets me compare the model’s prediction with the game’s response."],
   ["Project origin", "I adapted Umang Bansal’s open-source BCI work. My repository includes the Arduino sketch, data collection script, training notebook and live prediction code."]
  ]}
];

const experience = [
 ['Team Ojas Racing','Electrical Principal Engineer & Perception Lead','Formula Student Electric','I lead perception and the vehicle electrical architecture. My work spans CAN IDs and communication, Rear ECU firmware, BAMOCAR states, PCB bring-up, power distribution and cross-subsystem integration.','project.html?id=ojas'],
 ['Electrifuel Pvt. Ltd.','Embedded Systems Intern','18 May – 24 June 2026','I developed STM32 BMS firmware for a battery paralleling and hot-swap system using Honda Mobile Power Packs. I worked on CAN data extraction, SPI battery-monitor communication, SOC/SOH-related firmware, PCB validation and hardware–software fault isolation.','project.html?id=mpp'],
 ['VIT Vellore','B.Tech · Electronics and Communication Engineering','2024 – Present','At VIT I split my time between electronics labs, robotics competitions and Team Ojas Racing. In 2025 I also attended the Synopsys Users Group conference.','achievements.html'],
 ['ASIC design training','Complete Digital IC Design Flow from Concept to Silicon · Udemy','Completed','I studied the RTL-to-GDSII flow, including synthesis, floorplanning, power planning, placement, clock tree synthesis, routing and design for test.','https://www.udemy.com/course/complete-digital-ic-design-flow-from-concept-to-silicon/']
];


// One record per result. Rank 0 is participation without a claimed placement.
const achievements = [
 {rank:1, event:'Pick & Place Bot', meet:'TechSolstice', venue:'MIT Bengaluru',
  story:'I took first place in the pick-and-place challenge. The task was to grip an object, carry it and release it at the target.'},
 {rank:1, event:'RC Racing', meet:'TechSolstice', venue:'MIT Bengaluru',
  story:'My second TechSolstice win came in RC Racing, a challenge in balancing cornering control and straight-line speed.'},
 {rank:2, event:'Fastest Line Follower', meet:'Off Road Mayhem', venue:'MIT Manipal',
  story:'I finished runner-up in the line follower challenge at MIT Manipal. My line follower project uses an infrared array and PID control to correct the robot’s course.', project:'line'},
 {rank:2, event:'Drone It Yourself', meet:'Yantra 2024', venue:'VIT Vellore',
  story:'I finished second in Drone It Yourself at Yantra, VIT Vellore’s 2024 technical festival.'},
 {rank:0, event:'TechnoXian World Cup', meet:'Fastest Line Follower & RC Car Racing', venue:'2025',
  story:'I competed in two events at the 2025 World Cup, switching between autonomous line following and remote-controlled racing.'}
];
