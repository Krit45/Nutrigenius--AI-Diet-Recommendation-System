"""Train and audit a diet-recommendation model on diet_recommendations_dataset.csv.
Run: python train_diet_model.py path/to/diet_recommendations_dataset.csv
Writes results.json and model.json next to this script."""
import sys, json, warnings
import numpy as np, pandas as pd
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.dummy import DummyClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
warnings.filterwarnings('ignore')

path = sys.argv[1] if len(sys.argv) > 1 else 'diet_recommendations_dataset.csv'
# keep_default_na=False: the text "None" is a real category, not a missing value.
d = pd.read_csv(path, keep_default_na=False)
y = d['Diet_Recommendation']
cv = StratifiedKFold(5, shuffle=True, random_state=0)

num = ['Age','Weight_kg','Height_cm','BMI','Daily_Caloric_Intake','Cholesterol_mg/dL','Blood_Pressure_mmHg','Glucose_mg/dL','Weekly_Exercise_Hours','Adherence_to_Diet_Plan','Dietary_Nutrient_Imbalance_Score']
cat = ['Gender','Severity','Physical_Activity_Level','Dietary_Restrictions','Allergies','Preferred_Cuisine']
vitals = ['Age','BMI','Cholesterol_mg/dL','Blood_Pressure_mmHg','Glucose_mg/dL']

def prep(nc, cc):
    return ColumnTransformer([('n', StandardScaler(), nc), ('c', OneHotEncoder(handle_unknown='ignore'), cc)])
def score(model, X): return float(np.mean(cross_val_score(model, X, y, cv=cv, scoring='accuracy')))

res = {'rows': len(d), 'class_counts': y.value_counts().to_dict()}
res['baseline_majority_class'] = score(DummyClassifier(strategy='most_frequent'), d)
res['disease_only_tree'] = score(make_pipeline(prep([], ['Disease_Type']), DecisionTreeClassifier(random_state=0)), d[['Disease_Type']])
res['everything_except_disease_forest'] = score(make_pipeline(prep(num, cat), RandomForestClassifier(300, random_state=0)), d[num+cat])
res['vitals_only_forest'] = score(make_pipeline(prep(vitals, []), RandomForestClassifier(300, random_state=0)), d[vitals])
res['vitals_only_logistic'] = score(make_pipeline(prep(vitals, []), LogisticRegression(max_iter=1000)), d[vitals])
res['all_features_forest'] = score(make_pipeline(prep(num, cat+['Disease_Type']), RandomForestClassifier(300, random_state=0)), d[num+cat+['Disease_Type']])

tab = pd.crosstab(d['Disease_Type'], d['Diet_Recommendation'])
res['label_by_disease'] = {k: v for k, v in tab.to_dict('index').items()}
res['label_is_function_of_disease'] = bool((tab.gt(0).sum(axis=1) == 1).all())
ob = d[d.Disease_Type=='Obesity']; di = d[d.Disease_Type=='Diabetes']; no = d[d.Disease_Type=='None']; hy = d[d.Disease_Type=='Hypertension']
res['consistency_checks'] = {
  'obesity_patients_with_bmi_below_25': round(float((ob.BMI<25).mean()),3),
  'no_disease_patients_with_bmi_30_or_more': round(float((no.BMI>=30).mean()),3),
  'mean_glucose_diabetes_vs_none': [round(float(di['Glucose_mg/dL'].mean()),1), round(float(no['Glucose_mg/dL'].mean()),1)],
  'mean_bp_hypertension_vs_none': [round(float(hy.Blood_Pressure_mmHg.mean()),1), round(float(no.Blood_Pressure_mmHg.mean()),1)],
  'corr_calories_vs_weight': round(float(d.Daily_Caloric_Intake.corr(d.Weight_kg)),3)}

# The only learnable model: disease -> pattern. Export as a tiny rule table.
tree = make_pipeline(prep([], ['Disease_Type']), DecisionTreeClassifier(random_state=0)).fit(d[['Disease_Type']], y)
rules = {k: max(v, key=v.get) for k, v in tab.to_dict('index').items()}
json.dump({'type':'lookup','input':'Disease_Type','output':'Diet_Recommendation','rules':rules,
           'note':'Synthetic dataset: label is fully determined by Disease_Type. Other columns carry no signal.'}, open('model.json','w'), indent=1)
json.dump(res, open('results.json','w'), indent=1)
print(json.dumps(res, indent=1))
