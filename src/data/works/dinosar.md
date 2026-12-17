---
title: "DINOSAR: Large-Scale SAR Self-Supervised Pretraining with Content-Aware View Construction"
description: A large-scale SAR self-supervised pretraining framework that constructs views around informative scattering structures.
type: paper
year: 2026
venue: International Journal of Digital Earth
authors:
  - "Yan Tang*"
  - "Yifeng Jin*"
  - Zekai Miao
  - Min Ji
  - Yu Duan
  - Shaoming Zhang
  - Jianmei Wang
links:
  paper: https://doi.org/10.1080/17538947.2026.2757416
  code: https://github.com/kenanking/DINOSAR
  project: https://ehehe.cn/DINOSAR/
abstract: >-
  We propose DINOSAR, a large-scale SAR self-supervised pretraining framework
  that constructs views around informative scattering structures instead of
  random crops. Content-aware multi-crop (CAMC) combines a ratio-gradient
  content map, scene-adaptive anchors, and coverage diversity within a
  teacher-student self-distillation framework trained with DINO, iBOT, and
  KoLeo objectives. Pretrained on the 7.05M-image UniSAR-7M corpus, DINOSAR
  improves frozen k-NN by 7.98 pp over random crops and reaches 77.02% top-1 on
  SOC-40, transferring to classification, few-shot recognition, detection,
  segmentation, and image-text retrieval.
cover: ../../assets/works/dinosar-cover.png
order: 2
---
