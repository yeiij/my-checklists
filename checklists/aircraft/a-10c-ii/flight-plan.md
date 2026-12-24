---
layout: checklist
subtitle: A-10C II Tank Killer
title: Flight Plan Setup
order: 3
description: Create and activate a navigation route from the CDU, using existing or manually entered waypoints.
scope: For DCS simulation only. This checklist covers navigation within the simulator, not aircraft guidance in real flight.
reference: https://assets.chucksguides.com/aircraft/dcs/a-10c/b399b775527d32167235968d389db3c6/490.page.html
---

## Preparation

> **Prerequisites** — the CDU and EGI must be powered, alignment completed in NAV mode, and EGI selected on the NMSP. Complete Cold Start first if needed.

- [ ] **AAP CDU page selector** → `OTHER`  
  The rotary selector below the CDU enables access to its function keys.

## Create missing waypoints (if needed)

> **Only if a waypoint does not already exist.** If the mission has the waypoints you need, skip this section.
>
> - Open the map with **F10** and note the latitude, longitude and terrain elevation of each intended navigation point. Use degrees and decimal minutes (DDM), not decimal degrees.
> - Set **STEER PT** to `MISSION`. On the CDU, press **WP**, then select **WAYPOINT** to open the WAYPT page.
> - Press the line select key (LSK) beside the `?NN` field to copy the current waypoint into the next unused waypoint number. Verify that a new point was created before editing.
> - Select coordinate format `L/L`. Enter the latitude and longitude separately on the CDU keypad; transfer each value using the adjacent left-side LSK.
> - For north/east coordinates, enter only the digits: latitude `DDMMmmm` (7 digits), longitude `DDDMMmmm` (8 digits, with a leading zero if needed). Verify that the displayed coordinates match the map.
> - Set a short, unique name using the LSK beside the waypoint name. Verify **EL** (terrain elevation, in feet); correct it if necessary. This is not the planned cruise altitude.
> - Record the new waypoint number. Repeat for every missing navigation point.
>
> [Waypoint page reference](https://www.digitalcombatsimulator.com/upload/iblock/7aa/DCS%20A-10C%20Flight%20Manual%20EN.pdf#page=458)

## Create the flight plan

- [ ] **STEER PT** → `FLT PLAN`  
  The selector is below the CDU on the AAP.
- [ ] **CDU** → `FPM`  
  Press the physical FPM key beneath the screen to open FPMENU.
- [ ] **Scratchpad** → `PLAN NAME`  
  Type a unique name, for example TRAINING.
- [ ] **NEW FP** → `SELECT`  
  Press the LSK beside the new-plan entry.
- [ ] **FPBUILD** → `OPEN NEW PLAN`  
  Select the FPBUILD entry associated with your new plan, if it is not already open.

## Add waypoints

- [ ] **First waypoint** → `ADD`  
  Type its waypoint database number in the scratchpad, then press the left LSK beside the first empty sequence slot.
- [ ] **Remaining waypoints** → `ADD IN ORDER`  
  Enter each waypoint number and use the next empty slot (NEXT). Use the CDU page rocker to advance when the current page is full.
- [ ] **Route sequence** → `VERIFY`  
  Confirm the displayed names and order. The sequence index is the position in this plan, not the waypoint database number. Waypoint 00 is INIT POSIT and may be included if useful.

> **Editing an existing plan:** open its FPBUILD page. Use INSERT to add a waypoint between existing entries, or NEXT to append one. Avoid selecting an occupied slot unless you intend to replace its waypoint.

## Activate and display

- [ ] **CDU** → `FPM`  
  Return to FPMENU.
- [ ] **Flight plan** → `SELECT`  
  Press the left LSK beside your plan. Confirm the asterisk identifies it as the active plan.
- [ ] **Waypoint sequencing** → `AUTO`  
  Press the LSK beside the active plan again if it shows MAN. AUTO selects the next waypoint as the aircraft approaches the current one; MAN requires manual selection.
- [ ] **MFCD** → `TAD`  
  Open the TAD page and confirm the waypoints are connected in the intended order.
- [ ] **Active steerpoint** → `FIRST INTENDED WAYPOINT`  
  Use the CDU or UFC STEER rocker if necessary. Check navigation guidance on the HUD.

> The flight plan supplies navigation guidance; it does not engage autopilot or fly the route by itself.
