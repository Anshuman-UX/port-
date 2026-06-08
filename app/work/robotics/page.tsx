import PageWrapper from "@/components/PageWrapper";
import Link from "next/link";
import TextScramble from "@/components/TextScramble";

export default function RoboticsProjectPage() {
  return (
    <PageWrapper className="flex flex-col min-h-screen py-16 md:py-24">
      {/* Back button */}
      <Link
        href="/work"
        className="font-mono text-xs text-muted hover:text-accent mb-8 inline-flex items-center gap-2 cursor-none select-none"
      >
        ← back.to_work()
      </Link>

      {/* Header */}
      <div className="relative mb-12">
        <span className="ghost-number hidden md:block">HW</span>
        <span className="font-mono text-xs text-accent block mb-2 relative z-10">
          {"// project.robotics.case_study"}
        </span>
        <h1 className="font-sans font-bold text-[48px] md:text-[72px] text-dark leading-none text-left relative z-10">
          <TextScramble text="Autonomous Drone" delay={200} />
        </h1>
        <p className="font-sans text-[16px] text-dark/70 mt-3 relative z-10 max-w-[650px] leading-relaxed">
          Engineered an autonomous GPS-denied drone system, bridging the gap between digital code and the physical world through complex hardware-software integration using ROS and visual telemetry.
        </p>
      </div>

      {/* Grid structure of metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 font-mono text-xs text-dark/80">
        <div className="border border-[var(--navbar-border)] p-4 bg-transparent">
          <span className="text-zinc-500 block mb-1">YEAR //</span>
          <span className="text-dark font-bold text-sm">2026</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-4 bg-transparent">
          <span className="text-zinc-500 block mb-1">ROLE //</span>
          <span className="text-dark font-bold text-sm">Hardware & Software</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-4 bg-transparent">
          <span className="text-zinc-500 block mb-1">FOCUS //</span>
          <span className="text-green-500 font-bold text-sm">ROS Integration</span>
        </div>
        <div className="border border-[var(--navbar-border)] p-4 bg-transparent">
          <span className="text-zinc-500 block mb-1">STATUS //</span>
          <span className="text-accent font-bold text-sm">Ongoing</span>
        </div>
      </div>

      {/* Detailed Technical Content */}
      <div className="grid grid-cols-1 md:grid-cols-[60fr_40fr] gap-12 w-full items-start">
        {/* Left Column — Detailed Breakdown */}
        <div className="flex flex-col gap-8">
          {/* Section 1: The Problem */}
          <div className="flex flex-col gap-3">
            <h3 className="font-sans font-bold text-xl text-dark">The Challenge</h3>
            <p className="font-sans text-sm text-dark/80 leading-relaxed">
              In real-world environments like dense forests, underground caves, or indoor facilities, satellite-based GPS signals are frequently degraded or entirely unavailable. Standard drones rely heavily on these signals to maintain position hold and navigate, meaning a loss of GPS often results in catastrophic failure.
            </p>
            <p className="font-sans text-sm text-dark/70 leading-relaxed">
              The objective was to engineer a custom drone capable of fully autonomous flight in these GPS-denied environments. This required a heavy focus on fusing complex hardware sensors (like optical flow and LiDAR) with a robust software stack running on a companion computer to calculate precise visual odometry.
            </p>
          </div>

          {/* Section 2: Core Engineering Architecture */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans font-bold text-xl text-dark">Hardware & System Architecture</h3>
            <div className="border border-[var(--navbar-border)] p-5 bg-transparent font-mono text-xs text-dark/80 flex flex-col gap-3 leading-relaxed rounded-[8px]">
              <span className="text-accent">{"// embedded_systems_log.txt"}</span>
              <div className="flex flex-col gap-2.5 font-mono text-[11px] text-dark/70 pl-2 border-l border-accent/25">
                <div>[01] SENSORY INPUT: Optical flow sensors and LiDAR arrays capture real-time ground velocity and altitude.</div>
                <div>[02] FLIGHT CONTROLLER: Dedicated hardware handles real-time PID loops and motor stabilization.</div>
                <div>[03] COMPANION COMPUTE: Raspberry Pi board processes sensor telemetry and executes high-level navigation logic.</div>
                <div>[04] IPC MESSAGING: MAVLink protocols bridge the communication between the flight controller and Pi.</div>
                <div>[05] NAVIGATION: ROS (Robot Operating System) nodes coordinate path planning, sensor fusion, and obstacle avoidance.</div>
              </div>
            </div>
          </div>

          {/* Section 3: Tech Stack Breakdown */}
          <div className="flex flex-col gap-3">
            <h3 className="font-sans font-bold text-xl text-dark">Key Engineering Achievements</h3>
            <ul className="flex flex-col gap-3 font-sans text-sm text-dark/80 pl-4 list-disc">
              <li>
                <strong>Custom Drone Assembly:</strong> Successfully assembled a custom autonomous drone chassis, integrating complex physical parts, ESCs, and embedded circuits for GPS-denied flight.
              </li>
              <li>
                <strong>Advanced Sensor Fusion:</strong> Implemented visual odometry mapping and telemetry configurations on a companion computer using LiDAR and optical flow data.
              </li>
              <li>
                <strong>MAVLink Communication:</strong> Established robust serial interfaces between the companion computer and flight controller utilizing MAVLink messaging protocols.
              </li>
              <li>
                <strong>ROS Integration:</strong> Configured foundational Robot Operating System (ROS) nodes using C++ and Python to effectively manage autonomous flight modes and sensor streams.
              </li>
            </ul>
          </div>

          {/* Section 4: Vision-Based SLAM */}
          <div className="flex flex-col gap-3 mt-4">
            <h3 className="font-sans font-bold text-xl text-dark">Vision-Based SLAM Integration</h3>
            <p className="font-sans text-sm text-dark/80 leading-relaxed">
              Without GPS, the drone relies entirely on Simultaneous Localization and Mapping (SLAM). By processing the downward-facing optical flow camera and LiDAR distance metrics through an Extended Kalman Filter (EKF), the system generates a localized 3D point cloud of its surroundings.
            </p>
            <p className="font-sans text-sm text-dark/70 leading-relaxed">
              This allows the drone to hold its position accurately even in turbulent indoor air currents, and autonomously route around dynamic obstacles without human intervention.
            </p>
          </div>

          {/* Section 5: Telemetry & Performance */}
          <div className="flex flex-col gap-4 mt-4">
            <h3 className="font-sans font-bold text-xl text-dark">System Performance Metrics</h3>
            <div className="grid grid-cols-2 gap-4 font-mono text-xs text-dark/80">
              <div className="border border-[var(--navbar-border)] p-4 bg-transparent rounded">
                <span className="text-zinc-500 block mb-1">CONTROL LATENCY</span>
                <span className="text-accent font-bold">~12ms</span>
              </div>
              <div className="border border-[var(--navbar-border)] p-4 bg-transparent rounded">
                <span className="text-zinc-500 block mb-1">SENSOR UPDATE RATE</span>
                <span className="text-accent font-bold">100Hz (LiDAR/Flow)</span>
              </div>
              <div className="border border-[var(--navbar-border)] p-4 bg-transparent rounded">
                <span className="text-zinc-500 block mb-1">HOVER ACCURACY</span>
                <span className="text-accent font-bold">± 0.2 meters (VIO)</span>
              </div>
              <div className="border border-[var(--navbar-border)] p-4 bg-transparent rounded">
                <span className="text-zinc-500 block mb-1">FLIGHT DURATION</span>
                <span className="text-accent font-bold">18-22 Minutes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Sidebar Stack Details */}
        <div className="flex flex-col gap-6 border border-[var(--navbar-border)] p-6 bg-transparent rounded-[16px]">
          <span className="font-mono text-xs text-accent">{"// stack.drone_hardware"}</span>
          
          <div className="flex flex-col gap-4 font-mono text-xs text-dark/75">
            <div>
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// embedded.boards"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill">Raspberry Pi</span>
                <span className="tag-pill">Flight Controller</span>
                <span className="tag-pill">ESP32</span>
              </div>
            </div>

            <div className="border-t border-[var(--navbar-border)] pt-4">
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// software.stack"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill">ROS</span>
                <span className="tag-pill">C++</span>
                <span className="tag-pill">Python</span>
                <span className="tag-pill">MAVLink</span>
              </div>
            </div>

            <div className="border-t border-[var(--navbar-border)] pt-4">
              <p className="text-dark font-bold uppercase tracking-wider mb-1.5 text-[10px] text-accent">{"// sensors.actuators"}</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="tag-pill">LiDAR</span>
                <span className="tag-pill">Optical Flow</span>
                <span className="tag-pill">Brushless Motors</span>
                <span className="tag-pill">ESCs</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer indicator */}
      <div className="mt-24 pt-8 border-t border-[var(--navbar-border)] text-center">
        <p className="font-mono text-[10px] text-muted">
          {"// drone.build() complete. autonomous systems online and awaiting telemetry."}
        </p>
      </div>
    </PageWrapper>
  );
}
