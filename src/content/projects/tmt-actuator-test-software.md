---
title: Test-station software for Thirty Meter Telescope actuators
summary: A Qt GUI and an embedded C server that drove and validated prototype mirror-segment actuators built in India for the Thirty Meter Telescope.
period: 2013 – 2014
org: Indian Institute of Astrophysics, Bangalore · TMT India
role: Lead developer of the test-station software, from joint early test programs to the finished system (BS thesis project, then a 9-month internship).
order: 7
featured: true
cover: /images/work/tmt_test_station.svg
coverAlt: Diagram of the actuator test station, embedded server and GUI
skills: [C++, Qt, embedded C, pthreads, TCP sockets, real-time plotting, hardware testing]
links:
  - { label: 'Full technical report (Zenodo)', href: 'https://doi.org/10.5281/zenodo.25598825' }
  - { label: 'GUI code (GitHub)', href: 'https://github.com/maharnab/tactsof' }
  - { label: 'Server code (GitHub)', href: 'https://github.com/maharnab/tactsof-server-side' }
  - { label: 'IIA report 2012–13, credit on p. 71 (PDF)', href: 'https://www.iiap.res.in/documents/597/IIA_Annual_Report_2012-13_English.pdf#page=78' }
---

The Thirty Meter Telescope's primary mirror has 492 segments, each positioned by three precision actuators. The first
Indian prototypes needed a quick, repeatable check at the factory: do both motors move the unit, and does the position
encoder follow? I wrote the software for the portable station that did this.

<figure>
  <img src="/images/work/tmt_test_station.svg" alt="Actuator under test, embedded server on an ARM single-board computer, and Qt GUI client over LAN" loading="lazy" />
  <figcaption>The test-station architecture.</figcaption>
</figure>

## Three versions in ten months

1. **Touchscreen program** (Qt-Embedded) on the station's ARM Linux board. Self-contained, but slow and hard to get
   data out of.
2. **PC program over a serial line**, with Windows and Linux packages and a manual. Plots appeared only after a test.
3. **PC program over Ethernet**, talking to a C server on the board. Values are plotted live and logged automatically.

Along the way I rebuilt the board's Linux kernel to repair the SPI bus that drives the voice coil.

<figure>
  <img src="/images/work/tmt_gui.png" alt="Main window with two empty plots and controls for moving the off-loader" loading="lazy" />
  <figcaption>A development version of the third interface: encoder plot above, sensor plot below, test controls on the right.</figcaption>
</figure>

## Results

<div class="fig-row">
  <figure>
    <img src="/images/work/tmt_vcm_response.svg" alt="Shaft position against time: a square wave with steps of 55 micrometres" loading="lazy" />
    <figcaption>Voice-coil test: the shaft follows a square-wave drive in 55 µm steps.</figcaption>
  </figure>
  <figure>
    <img src="/images/work/tmt_encoder_stability.svg" alt="Shaft position over 65 readings with no drive, scattering by a few nanometres" loading="lazy" />
    <figcaption>Encoder test with no drive: readings stable to 3.4 nm over 25 s.</figcaption>
  </figure>
</div>

- **Travel:** on the laboratory actuator the encoder gave 4.92 mm and a Vernier scale 4.93 mm, an agreement of 0.3%.
- **Voice coil:** successive steps repeated to within 0.1%.
- **Fault finding:** an apparent 20 mm jump turned out to be the position counter passing through zero. At the lower end
  of the range the shaft still followed the drive, but by only 18 nm, which points to a mechanical stop and not to a
  broken coil or encoder.

## Outcome

<figure>
  <img src="/images/work/tmt_testing_atl.jpg" alt="Maharnab Bhattacharjee at a computer in a factory laboratory, with the test-station electronics and an actuator in front" loading="lazy" />
  <figcaption>Testing an actuator with my software at Avasarala Technologies, Bangalore, August 2013. The test-station board and the actuator are on the right.</figcaption>
</figure>

- **Used at the factory:** three rounds of tests on eight prototype actuators at Avasarala Technologies, Bangalore, in
  August 2013, with the earlier versions. Prototypes from this programme went on to further testing in the US.
- **Credited** in the
  [IIA Academic Report 2012–13, p. 71](https://www.iiap.res.in/documents/597/IIA_Annual_Report_2012-13_English.pdf#page=78).
- **Presented** at the North-East Meet of Astronomers, Tezpur University, October 2015
  ([programme](https://web.archive.org/web/20201031105111/https://sites.google.com/site/nematezu/academic-projects)).
