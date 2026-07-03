# ML / Data Science Track — fundamentals refresh

Goal: interview-crisp on fundamentals you already half-know. Runs in the Wed/weekend reading slots W5–W12, then folds into system design.

## Topic map (tick each when you can explain it out loud, unprompted)

**Core supervised:** bias–variance; over/underfitting; regularization L1 vs L2; logistic regression from scratch; decision trees / random forest / gradient boosting (when each wins); SVM intuition.
**Metrics:** precision / recall / F1 / PR-AUC vs ROC-AUC (and when ROC lies — class imbalance); calibration; choosing a threshold from a business constraint. Fraud detection = your worked example for ALL of these.
**Unsupervised:** k-means vs DBSCAN vs isolation forest / one-class SVM (you shipped these — be able to defend the choice); PCA intuition.
**Time series:** SARIMA components, stationarity, why you chose it over an LSTM (or not) — your production story, interview-grade.
**Deep learning:** backprop at whiteboard depth; vanishing gradients; CNN vs RNN vs Transformer trade-offs; attention mechanics (Q/K/V); LSTM gates (you used them for SWIFT anomaly detection — tie it back).
**Stats for DS rounds:** hypothesis testing, p-values, confidence intervals, A/B test design + common pitfalls (peeking, multiple comparisons), bootstrap.
**Practical:** feature leakage, train/serve skew, class imbalance tactics, cross-validation choices, drift detection and monitoring.

## Sources

- StatQuest (YT) — fastest honest refresh per topic
- 3Blue1Brown neural-net series — visual backprop/attention
- The Illustrated Transformer — jalammar.github.io
- Chip Huyen, "Designing ML Systems" — the production-ML mental model
- Eugene Yan — evals, applied patterns

## Method

Same session loop as DSA: attempt to explain OUT LOUD first, then check the source, log the gap, re-explain cold next day. Fundamentals become second nature by narration, not by rereading.
