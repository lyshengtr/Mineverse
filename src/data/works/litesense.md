---
title: "LiteSense: Lifting Lightweight ToF with RGB for High-Resolution Metric Depth Estimation"
description: A lightweight RGB-ToF fusion framework for high-resolution metric depth estimation.
type: paper
year: 2026
venue: IEEE/CVF Conference on Computer Vision and Pattern Recognition
venueAbbr: CVPR
highlight: true
authors:
  - Yusheng Li
  - Lizhi Lou
  - Yan Tang
  - Zekai Miao
  - Shaoming Zhang
  - Jianmei Wang
links:
  paper: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_LiteSense_Lifting_Lightweight_ToF_with_RGB_for_High-Resolution_Metric_Depth_CVPR_2026_paper.pdf
  code: https://github.com/TJ-CVRSG/LiteSense
  dataset: https://drive.google.com/file/d/1YhEKEvQARr1c0OW348XC8rwQSIoltAOS/view?usp=drive_link
  supplement: https://openaccess.thecvf.com/content/CVPR2026/supplemental/Li_LiteSense_Lifting_Lightweight_CVPR_2026_supplemental.pdf
  poster: https://cvpr.thecvf.com/media/PosterPDFs/CVPR%202026/38124.png?t=1778660073.6400108
abstract: >-
  Metric depth estimation aims to recover depth maps with absolute scale, high
  resolution, and cross-scene consistency from visual observations. Existing
  approaches either rely on large-scale models or costly sensors to preserve
  metric accuracy and generalization, both ill-suited to resource-constrained
  deployment. In this paper, we propose LiteSense, a lightweight RGB-ToF fusion
  framework that leverages compact normalized histogram (CNH) signals together
  with RGB cues to achieve efficient and reliable metric depth estimation.
  Specifically, LiteSense leverages a U-Net-style encoder-decoder that forms an
  RGB-D input by concatenating RGB with upsampled ToF depth, providing explicit
  metric priors. To address resolution disparity and recover fine details, we
  introduce the Patch-wise CNH Spatial Injection (PCSI) module, which leverages
  zone-wise histogram measurements via cross-attention to guide high-level
  feature fusion. Extensively evaluated on NYUv2 and SUN RGB-D, LiteSense
  consistently outperforms monocular baselines and DELTAR with substantially
  lower computational cost, and demonstrates promising zero-shot
  generalization. We further introduce THDR3K, the first indoor RGB-ToF-CNH
  dataset, where LiteSense achieves real-world accuracy comparable to—and in
  challenging cases surpassing—Intel RealSense. All the relevant source codes
  and the collected dataset are available at GitHub.
cover: ../../assets/works/litesense-cover.png
order: 2
---
