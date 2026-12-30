# Diet dataset: training and audit report

Dataset: `diet_recommendations_dataset.csv`, 1,000 rows, 20 columns, no missing values
(the text "None" in Disease_Type, Dietary_Restrictions and Allergies is a real category, not a blank).
Script: `train_diet_model.py` (5-fold cross-validation, scikit-learn). Raw numbers: `results.json`.

## Result in one line
The label `Diet_Recommendation` is fully determined by `Disease_Type`. Every other column is statistically unrelated to it.

## How the label is made
| Disease_Type | Diet_Recommendation | Rows |
|---|---|---|
| Diabetes | Low_Carb | 258 |
| Hypertension | Low_Sodium | 316 |
| Obesity | Balanced | 222 |
| None | Balanced | 204 |

## Cross-validated accuracy
| Model and inputs | Accuracy |
|---|---|
| Always guess the most common class (baseline) | 42.6% |
| Disease_Type only (decision tree) | 100% |
| Everything except Disease_Type (random forest) | 41.9% |
| Vitals only: age, BMI, cholesterol, blood pressure, glucose (random forest) | 35.8% |
| Vitals only (logistic regression) | 42.2% |
| All columns (random forest) | 100% |

Without Disease_Type, no model beats guessing the most common class. With it, the "model" is a four-row lookup table, saved in `model.json`.

## Data quality checks (why the other columns carry no signal)
- BMI equals weight / height squared in every row (this column is internally consistent).
- 42.8% of "Obesity" patients have a BMI below 25. 37.7% of patients with no disease have a BMI of 30 or more.
- Mean glucose is 137.9 mg/dL for diabetes and 137.1 for no disease. Mean systolic pressure is 144.3 for hypertension and 142.9 for no disease.
- Daily calorie intake has almost no relationship with weight (correlation -0.07) or with activity level (sedentary patients average the highest intake).
- Preferred cuisine and allergies show no relationship with the label.

This pattern is typical of a synthetic (randomly generated) dataset. Real clinical data would show glucose differing by diabetes status.

## What this means
- A model trained on this file can only learn "Diabetes -> Low_Carb, Hypertension -> Low_Sodium, otherwise Balanced". It cannot learn from age, weight, BMI, vitals or cuisine.
- It must not be used to give personal diet advice to people with a medical condition. The labels are not clinical evidence.
- It does not help calibrate calorie targets, because its calorie column is unrelated to body size.

## Use in NutriGenius
Only one safe use: when someone ticks Diabetes or High blood pressure, the site now adds one line of general information (diabetes: patterns often limit refined carbohydrates and added sugar; high blood pressure: patterns often limit sodium). It still refuses to generate a plan and refers the person to a clinician or dietitian.

## To make a real model
You would need a dataset with real, verified outcomes (for example a clinical nutrition study or food-record data with measured results), plus sodium, sugar and carbohydrate values for each food so meals could be filtered by those limits.
