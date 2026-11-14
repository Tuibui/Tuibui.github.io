# ESP32 DC Motor Controller

A 12 V brushed DC motor controller designed in KiCad. The schematic and PCB layout are complete; the hardware has not yet been manufactured or tested.

## Design

- ESP32-WROOM-32 controller and DRV8871 H-bridge.
- GPIO25 drives IN1; GPIO26 drives IN2 for direction and PWM control.
- R3 = 32.4 kOhm, 1%: approximately 1.98 A nominal current chopping. Device and resistor tolerances allow approximately 1.80-2.15 A, so this is not a strict 2 A maximum.
- LM2596 buck converter: 12 V to 5 V. LD1117 regulator: 5 V to 3.3 V.
- C2 = 330 uF / 16 V low-ESR electrolytic. L1 = 33 uH, saturation current at least 4 A.
- USB-C and CP2102N provide a USB-to-UART programming/Serial Monitor interface. A DTR/RTS transistor interlock supports auto-boot, alongside manual BOOT/RESET buttons.
- USB-C is data only. Supply 12 V at J3; connect the motor at J2. J4 is the 5 V auxiliary output.

## PCB

100 x 80 mm, two copper layers, nominal 1.6 mm FR-4 and 35 um copper. Four 3.2 mm M3 holes use a 90 x 70 mm pattern. The layout includes wide motor-current paths, ground fills, thermal vias and regulator heat-spreading copper. The ESP32 antenna extends beyond the top edge; USB-C is at the right edge.

Minimum track/space is 0.15 mm, with 0.20 mm minimum plated thermal holes. Confirm these fabrication capabilities before ordering.

## Verification

KiCad 10.0.8: zero ERC violations, zero PCB DRC violations, zero unconnected items and zero schematic-parity issues. These are design checks, not measured hardware results. Continuous 2 A operation and device temperatures still need prototype testing. USB controlled impedance has not been certified against a fabricator stackup.

## Files

- kicad-project.zip: complete KiCad project, custom footprints, fabrication data, STEP model and validation reports.
- gerbers.zip: bare-board manufacturing layers and separate PTH/NPTH drills.
- schematic.pdf: complete circuit drawing.

The reference BOM includes known IC/USB connector part numbers and generic passive specifications. Select remaining actual components to match the footprints and ratings. Application firmware is not included. Configure CP2102N as self-powered for production. Remove R11 before driving ESP32 RX with an external UART adapter at J1.

## สรุปภาษาไทย

บอร์ดควบคุมมอเตอร์ DC 12 V ด้วย ESP32 และ DRV8871 ออกแบบ PCB สองชั้นขนาด 100 x 80 มม. พร้อม USB-C สำหรับเขียนโปรแกรมและดู Serial Monitor โดยยังต้องจ่ายไฟ 12 V แยก ผ่าน ERC/DRC แล้ว แต่ยังไม่ได้ผลิตหรือทดสอบฮาร์ดแวร์ ต้องตรวจสอบอุณหภูมิและการทำงานจริงก่อนใช้งานที่กระแส 2 A ต่อเนื่อง
