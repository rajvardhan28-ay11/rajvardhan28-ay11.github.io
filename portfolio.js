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
  summary:'Electrical leadership across vehicle integration, power distribution, CAN architecture and real-time perception.',
  metric:['Electrical Principal Engineer','Perception Lead'],
  notes:[
   ['Technical leadership','As Electrical Principal Engineer and Perception Lead, I lead engineering decisions across the vehicle electrical architecture, perception stack, PCB development and cross-team integration.'],
   ['CAN system integration','I define CAN IDs and message content, implement STM32 firmware for transmit and receive paths, validate bus behaviour and isolate integration faults across ECUs.'],
   ['Rear ECU and startup control','I supervise tractive-system activation logic using TSMS, brake/interlock, CAN shutdown status and Ready-to-Drive requests. RFE and RUN outputs are sequenced with a controlled delay.'],
   ['Motor controller and vehicle testing','I work on BAMOCAR operating states and enable logic, and validate front/rear ECUs, TSAL, battery monitoring and vehicle electrical systems during bring-up and test runs.']
  ]},
 {id:'timing',field:'vlsi',title:'ML for static timing analysis',tech:'Verilog · OpenROAD · Python',figure:'timing',
  repo:'rajvardhan28-ay11/ml-assisted-static-timing-analysis',
  summary:'I used OpenSTA results from four digital designs to train a model that predicts path slack and flags critical paths.',
  metric:['424 timing paths','98.35% classification','4.265 ps MAE'],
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
   ['Complete RTL-to-timing flow','I implemented and verified an 8-bit ALU, multiplier, comparator and four-tap FIR filter. The design flow covers Icarus simulation, Yosys synthesis, OpenROAD physical implementation and OpenSTA timing analysis.'],
   ['Physical-design experiment','I swept five clock periods and three core-utilisation levels, producing 424 path-level samples from 48 successful runs while preserving failed configurations as reproducibility artefacts.'],
   ['Model and critical-path screening','Linear regression achieved 4.265 ps MAE and 0.9968 R² under configuration-grouped validation. The model classified slack sign with 98.35% accuracy, 99.05% precision and 98.89% F1, providing a fast screening layer rather than replacing signoff STA.']
  ]},
 {id:'gesture',field:'robotics',title:'Gesture-controlled car',tech:'OpenCV · MediaPipe · ESP32',figure:'hand',
  repo:'rajvardhansingh25/Gesture-Controlled-Car',
  summary:'A real-time computer-vision interface converts hand gestures into wireless five-mode robot motion commands.',
  metric:['5 motion modes','Live webcam','UDP control'],
  notes:[
   ['Recognising the hand','I used OpenCV and MediaPipe to extract finger positions from live webcam frames and map gestures to forward, reverse, left, right or stop.'],
   ['Moving the car','I sent the commands over Wi-Fi using UDP. I transmitted changes immediately and repeated held commands at 200 ms intervals. The computer handles perception while the ESP32 drives the motors.']
  ]},
 {id:'ecu',field:'embedded',title:'Rear ECU firmware',tech:'STM32H723 · FDCAN · C',figure:'board',
  repo:'rajvardhansingh25/Rear_ECU',second:'rajvardhan28-ay11/Rear_ECU_H723',
  summary:'A real-time rear ECU firmware architecture for tractive-system sequencing and safety-prioritised CAN control.',
  metric:['STM32H723','FDCAN2','RFE + RUN'],
  notes:[
   ['Inputs and safety state','The firmware supervises TSMS, brake/interlock input, shutdown status received over CAN and Ready-to-Drive requests. CAN message handling prioritises safety-critical vehicle states.'],
   ['Controlled activation','The ECU manages RFE and RUN outputs and applies a 500 ms delay between RFE and RUN in the H723 implementation.'],
   ['Implementation','The STM32H723 FDCAN peripheral was configured in STM32CubeMX with receive handling, modular firmware structure and deterministic real-time execution in Embedded C.']
  ]},
 {id:'hmi',field:'embedded',title:'CAN / SPI / UART vehicle HMI',tech:'STM32H7 · ESP32 · Nextion',figure:'board',
  summary:'A low-latency multi-interface system that moves vehicle data from the STM32 CAN bus to a Nextion HMI through ESP32.',
  metric:['CAN → SPI','SPI → UART','Real-time HMI'],
  notes:[
   ['System architecture','STM32H7 receives and processes vehicle CAN/FDCAN data, transfers telemetry to an ESP32 over SPI and sends formatted information to a Nextion HMI over UART.'],
   ['Data flow','The system was designed around predictable packet boundaries and low-latency updates for battery, vehicle and system information displayed to the operator.'],
   ['Responsibilities','I worked across CAN interfaces, packet exchange, ESP32 bridge firmware, UART communication and HMI data presentation.']
  ]},
 {id:'mpp',field:'embedded',title:'Honda Mobile Power Pack CAN system',tech:'STM32 · CAN · BMS · SOC / SOH',figure:'battery',
  repo:'rajvardhan28-ay11/4_MPP',
  summary:'At Electrifuel I wrote STM32 firmware to decode CAN messages from up to four Honda battery packs and display their status over UART.',
  metric:['4 MPP packs','CAN decoding','SOC + SOH'],
  notes:[
   ['Internship objective','During my Embedded Systems internship at Electrifuel, I worked on battery paralleling and hot-swap integration for the Honda Mobile Power Pack project.'],
   ['CAN communication','I helped assign CAN IDs, establish STM32 CAN communication and decode pack voltage, fault and battery status messages received from multiple MPP units.'],
   ['Battery data','I decoded each pack’s reported state of charge and state of health alongside voltage and fault data. I also worked on local SOC and SOH algorithms in separate BMS firmware.'],
   ['Integration and debugging','I supported PCB bring-up and used CAN, SPI and firmware debugging to isolate hardware and software faults during system integration.']
  ]},
 {id:'cnn',field:'vlsi',title:'FPGA CNN accelerator',tech:'Verilog · RTL · MAC',figure:'cnn',
  repo:'rajvardhan28-ay11/FPGA-CNN-Digit-Recognition',
  summary:'A streaming Verilog-2005 FPGA CNN accelerator for handwritten-digit classification with parallel convolution and MAC-based dense layers.',
  metric:['96.94% quantized accuracy','784-pixel input','14 reference frames'],
  notes:[
   ['Streaming datapath','The RTL architecture processes 784 unsigned pixels, builds 676 valid 3×3 windows and computes four convolution feature maps with registered signed sums.'],
   ['Quantized model','The exported 8-bit model achieved 96.94% accuracy on 360 holdout images. The integer model agreed with the floating-point model on 359 of 360 images.'],
   ['Independent verification','Four convolution outputs, ReLU quantization, 2×2 max pooling and ten parallel MAC scores are organized as one self-checking RTL flow. I compared the Python reference and streaming model on 14 frames. HDL simulation, synthesis and on-board testing are separate verification steps.']
  ]},
 {id:'line',field:'robotics',title:'High-speed line follower',tech:'ESP32 · PID · KTIR0711S',figure:'line',
  summary:'I used an infrared array to estimate the robot’s position and steer it through curves.',
  notes:[
   ['Position error','I read the KTIR0711S infrared sensor array and estimated how far the centre of the robot was from the line.'],
   ['Motor correction','The PID controller on the ESP32 converts that error into a difference between the left and right motor speeds.']
  ]},
 {id:'emg',field:'embedded',title:'Muscle fatigue monitor',tech:'ESP32 · Python · Chart.js',figure:'wave',
  repo:'rajvardhansingh25/EMG-Fatigue-Muscle-Detector',
  summary:'A live dashboard that compares muscle activity with changes in the EMG frequency spectrum.',
  notes:[
   ['Signal processing','I filtered the signal on an ESP32 and calculated its RMS amplitude to track muscle activity. I used an FFT to estimate median frequency and track shifts associated with fatigue.'],
   ['Live visualisation','I streamed the readings to a Python bridge and displayed activity, median frequency and a fatigue index on a live dashboard.']
  ]},
 {id:'traffic',field:'vlsi',title:'Three-way traffic controller',tech:'Verilog · Finite state machine',figure:'lights',
  repo:'rajvardhan28-ay11/Verilog-Traffic-Control-FSM',
  summary:'I designed a six-state controller for a T-junction, coordinating four signal groups in Verilog.',
  media:[{src:'assets/robotics/traffic-light-system-design.png',alt:'Hand-drawn T-junction traffic-light system design',caption:'The original T-junction state plan used to map the signal sequence.'}],
  notes:[
   ['State transitions','I sequenced the red, yellow and green outputs for a three-way junction in Verilog. The logic coordinates the two main-road signals, a turning lane and the side road.'],
   ['Visual model','The interactive view steps through the output states independently of clock timing. The Vivado resource report lists 23 LUTs, six flip-flops and 14 I/O pins.']
  ]},
 {id:'bms',field:'embedded',title:'Battery monitoring firmware',tech:'STM32 · SPI · BMS',figure:'battery',
  repo:'rajvardhan28-ay11/soc_soh_int',
  summary:'STM32 BMS firmware for battery measurements, fault reporting, CAN telemetry and SOC/SOH development.',
  metric:['SPI BMS data','SOC calculation','SOH estimation'],
  notes:[
   ['Battery interface','The firmware establishes SPI communication with the battery monitor and reads cell voltages and fault codes.'],
   ['CAN telemetry','The system defines the data exchange for pack voltage, cell faults, charger-relay state, individual cell voltages and error codes.'],
   ['Battery algorithms','Development covers local state-of-charge calculation and storage of SOC estimates, with state-of-health estimation and passive balancing identified in the engineering roadmap.']
  ]},
 {id:'iso-bms',field:'embedded',title:'isoSPI BMS energy-state firmware',tech:'STM32 · isoSPI · SOC / SOH',figure:'battery',
  summary:'BMS firmware for aggregating cell voltages by stack and tracking pack state through coulomb counting, energy totals and cycle-based state-of-health estimates.',
  metric:['Stack-voltage aggregation','Coulomb-counted SOC','Cycle-based SOH'],
  notes:[
   ['Stack-voltage aggregation','The firmware sums cell voltages into per-stack totals and provides the combined values for battery-state reporting and test output.'],
   ['Coulomb counting','Current and elapsed time feed the energy-state calculation. Charge and discharge update separate amp-hour and watt-hour counters and remaining capacity.'],
   ['State of charge','SOC is calculated from remaining capacity relative to the configured capacity, adjusted by the SOH value, and clamped to a 0–100% range.'],
   ['Cycle-based SOH','SOH is estimated from the saved cycle count, decreasing by one percentage point every 65 cycles and bounded at 80%. The current code responds to over- and under-voltage faults by adjusting remaining capacity; explicit SOH decrements for those faults are commented out.']
  ]},
 {id:'eog',field:'robotics',title:'Personalized EOG gaze estimation',tech:'EOG · Signal processing · Machine learning',figure:'eog',
  summary:'A camera-free eye-tracking pipeline that estimates horizontal and vertical gaze direction from EOG signals, then personalizes the model with a short calibration.',
  metric:['1,800 trials','6 participants','20-point calibration'],
  notes:[
   ['From signal to trial','I built a preprocessing pipeline for six participants, extracting 300 forward eye-movement trials per person, filtering slow baseline drift and resampling each trial to a consistent 256-sample, two-channel representation.'],
   ['Generalization across people','I evaluated models using leave-one-subject-out validation so each test participant was unseen during training. A feature-based Random Forest reached average errors of 3.265° horizontal and 2.167° vertical before personal calibration.'],
   ['A practical calibration','A fixed 20-point gaze grid personalizes the model without relying on knowledge of a new user’s future gaze distribution. The final cross-subject result was 2.283° horizontal MAE and 1.814° vertical MAE.'],
   ['Honest limits','The dataset contains six participants. Performance is still person-dependent, and the promising CNN result was measured on one held-out participant only rather than the full LOSO protocol.']
  ]},
 {id:'eeg',field:'embedded',title:'Brain–computer interface',tech:'Arduino · EEG · Python',figure:'brain',
  summary:'I used changes in EEG signals to control a video game hands-free.',
  notes:[
   ['Acquisition and processing','I collected EEG data with an Arduino and processed it in Python to distinguish focus from relaxation.'],
   ['Game input','I mapped changes between the two states to game commands, creating a hands-free input for the game.']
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
