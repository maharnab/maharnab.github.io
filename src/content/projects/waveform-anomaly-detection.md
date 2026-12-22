---
title: Anomaly detection on detector waveforms
summary: Machine-learning, deep-learning and heuristic methods to find abnormal SiPM waveforms in calorimeter data.
period: 2026 – ongoing
org: LHEP, JINR · NICA-MPD ECAL
role: Sole developer.
order: 3
featured: true
cover: /images/work/waveform_anomaly_examples.png
coverAlt: Normal SiPM pulses next to examples flagged as anomalous
skills: [autoencoders, CNNs, boosted trees, anomaly detection, C++17, Python]
needsInput: true
---

## The problem

Each calorimeter channel records a 60-sample waveform per event. Most pulses are textbook shapes, but a small
fraction are not: saturation, pile-up, distorted tails, baseline shifts, dead or noisy channels. These are rare
(roughly one in a thousand in a typical run), easy to miss in aggregate statistics, and they bias
calibrations if left in.

## What I do

I use autoencoders, convolutional neural networks and boosted trees to find these waveforms, and test them against a
heuristic method of my own. The heuristic method checks each waveform for a misplaced peak, an incorrect pulse shape,
unexpected spikes and saturation.

<figure>
  <img src="/images/work/waveform_anomaly_examples.png" alt="Left: 300 normal pulses with their median. Right: six flagged pulses with anomaly codes" loading="lazy" />
  <figcaption>Left: normal pulses from one run. Right: pulses flagged as abnormal.</figcaption>
</figure>
