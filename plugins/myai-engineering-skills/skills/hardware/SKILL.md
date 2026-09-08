---
name: hardware
description: Electronics and embedded engineering judgment for component choice, circuits, power, interfaces, PCB review, firmware, bring-up, and physical debugging. Use when software assumptions meet electrical reality.
---

# Hardware

Design for measured margins and diagnosable failure.

1. Turn requirements into electrical limits: voltage, current, timing, bandwidth, accuracy, environment, lifetime, availability, and cost.
2. Check absolute maximum ratings separately from recommended operating conditions.
3. Budget power across steady state, startup, transients, sleep, heat, and battery aging.
4. Define logic levels, pull states, termination, isolation, grounding, and connector failure behavior at every interface.
5. Make reset, boot, programming, test points, and safe-state behavior explicit.
6. Keep firmware recoverable: watchdog, bounded retries, versioned settings, safe update path, and useful fault records.

Bring up rails and clocks before peripherals. Change one variable at a time, measure at the failing boundary, and preserve known-good firmware and hardware configurations. Never treat a passing bench demo as environmental or production validation.
