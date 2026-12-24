---
layout: checklist
subtitle: A-10C II Tank Killer
title: Cold Start
order: 1
description: Simplified engine start, avionics and navigation alignment, without full system tests.
scope: For DCS simulation only. This is a learning checklist, not a complete aircraft or pre-takeoff procedure.
reference: https://assets.chucksguides.com/pdf/DCS%20A-10C%20Warthog%20Guide.pdf#page=113
---

## Electrical power

- [ ] **BATTERY** → `PWR`
- [ ] **INVERTER** → `STBY`
- [ ] **APU** → `START`
- [ ] **APU RPM** → `100 %`  
  **Wait:** until RPM stabilizes.
- [ ] **APU GEN** → `PWR`  
  Check that electrical power is available.

> **Verify defaults** — normally preset in DCS. Adjust only if different.
>
> - **MAIN BOOST PUMPS L/R** → `ON`
> - **WING BOOST PUMPS L/R** → `ON`

## Start alignment

- [ ] **CDU** → `ON`
- [ ] **EGI** → `ON`  
  Keep the aircraft stationary during alignment.
- [ ] **STEER PT** → `FLT PLAN`

## Engine start

> **Verify defaults** — normally preset in DCS. Adjust only if different.
>
> - **ENG OPER L/R** → `NORM`
> - **ENG FUEL FLOW L/R** → `NORM`
> - **AC GEN L/R** → `PWR`

- [ ] **LEFT THROTTLE** → `IDLE`  
  Engine Start Left · Right Alt + Home.
- [ ] **Left engine core RPM** → `≈ 56 %`  
  **Wait:** until RPM stabilizes before starting the right engine.
- [ ] **RIGHT THROTTLE** → `IDLE`  
  Engine Start Right · Right Ctrl + Home.
- [ ] **Right engine core RPM** → `≈ 56 %`  
  **Wait:** until RPM stabilizes. Confirm that both engines and their generators are operating.
- [ ] **APU GEN** → `OFF`
- [ ] **APU** → `OFF`

## Avionics and stabilization

- [ ] **ANTI-SKID** → `ON`
- [ ] **PITOT HEAT** → `ON`
- [ ] **MFCD L/R** → `DAY`  
  The selector is in the lower-left corner of each display.
- [ ] **CICU** → `ON`
- [ ] **JTRS** → `ON`
- [ ] **IFFCC** → `ON`
- [ ] **YAW SAS L/R** → `ENGAGE`
- [ ] **PITCH SAS L/R** → `ENGAGE`

## Complete alignment

- [ ] **CDU · ALIGN** → `T = 4.0 0.8`  
  **Wait:** for INS NAV RDY (approximately 4 minutes after powering on EGI).
- [ ] **CDU · NAV** → `*NAV`  
  Select NAV using the third right-side key on the ALIGN page.
- [ ] **NMSP** → `EGI`  
  Select EGI as the navigation source.
- [ ] **EAC** → `ARM`
- [ ] **RADAR ALT** → `NRM`

## Cockpit

- [ ] **Altimeter** → `LOCAL QNH`  
  At Kobuleti, approximately 59 ft on the ground. For other airfields, check the elevation in the F10 map.
- [ ] **CANOPY** → `CLOSED / LOCKED`
- [ ] **SEAT ARM HANDLE** → `ARMED`
