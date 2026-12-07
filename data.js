
"use strict";

window.ML_DATA = {
  topics: [
    ["Introduction to Machine Learning","Foundations","Learning from data; supervised, unsupervised and reinforcement learning."],
    ["Mathematical Foundations","Foundations","Linear algebra, calculus, probability, statistics and optimization."],
    ["Data Representation","Foundations","Feature vectors, matrices, labels, categorical and numerical variables."],
    ["Scikit-learn","Foundations","Estimators, transformers, pipelines, model selection and metrics."],
    ["Data Acquisition and Web Scraping","Foundations","Responsible collection, APIs, HTML parsing and provenance."],
    ["Data Wrangling and Preprocessing","Foundations","Missing values, duplicates, encoding, scaling and leakage prevention."],
    ["Feature Engineering","Foundations","Feature creation, selection, transformations and domain knowledge."],
    ["Model Training and Validation","Foundations","Train/test split, cross-validation, bias, variance and generalization."],
    ["k-Nearest Neighbors (kNN)","Supervised","Distance-based classification and regression."],
    ["Naive Bayes","Supervised","Bayes theorem and conditional independence."],
    ["Linear Regression","Supervised","Least-squares estimation and continuous prediction."],
    ["Logistic Regression","Supervised","Sigmoid probabilities and classification thresholds."],
    ["Support Vector Machines","Supervised","Maximum-margin classification and kernel methods."],
    ["Decision Trees","Supervised","Recursive partitioning, entropy and Gini impurity."],
    ["Random Forests","Supervised","Bootstrap aggregation and randomized tree ensembles."],
    ["Principal Component Analysis (PCA)","Unsupervised","Variance, covariance, eigenvectors and dimensionality reduction."],
    ["Manifold Learning: MDS, Isomap and LLE","Unsupervised","Nonlinear embeddings and neighborhood geometry."],
    ["k-Means Clustering","Unsupervised","Centroid assignment and iterative within-cluster optimization."],
    ["Face Detection Pipeline","Application","Image preprocessing, candidate windows, scoring and detection evaluation."]
  ],

  datasets: [
    {name:"Iris Flower Dataset",type:"Classification",rows:"150",features:"4 numeric features",classes:"3 species",source:"Fisher / UCI; also distributed by scikit-learn",url:"https://scikit-learn.org/stable/datasets/toy_dataset.html#iris-plants-dataset",use:"Multiclass classification, visualization and model comparison."},
    {name:"Wine Recognition Dataset",type:"Classification",rows:"178",features:"13 numeric features",classes:"3 cultivars",source:"UCI Machine Learning Repository",url:"https://scikit-learn.org/stable/datasets/toy_dataset.html#wine-recognition-dataset",use:"Feature scaling, PCA and multiclass classification."},
    {name:"Breast Cancer Wisconsin (Diagnostic)",type:"Classification",rows:"569",features:"30 numeric features",classes:"2 classes",source:"UCI / scikit-learn",url:"https://scikit-learn.org/stable/datasets/toy_dataset.html#breast-cancer-dataset",use:"Binary classification, sensitivity and specificity."}
  ],

  animations: [
    {name:"k-Nearest Neighbors",steps:["Select a query observation.","Calculate distances to training observations.","Sort distances and select the nearest k neighbors.","Use majority vote for classification or average for regression.","Change k or the distance metric and observe the decision." ]},
    {name:"Naive Bayes",steps:["Estimate prior probabilities for each class.","Estimate feature likelihoods from training data.","Observe new feature values.","Apply Bayes theorem to calculate posterior probabilities.","Choose the class with the largest posterior probability."]},
    {name:"Linear Regression",steps:["Initialize model coefficients.","Predict target values using the current line.","Calculate residuals and the loss function.","Update parameters to reduce the loss.","Repeat until convergence or the iteration limit."]},
    {name:"Logistic Regression",steps:["Calculate the linear score z = wᵀx + b.","Apply the sigmoid function to obtain probability.","Compare probability with the selected threshold.","Calculate log-loss on labelled examples.","Update coefficients using gradient-based optimization."]},
    {name:"Support Vector Machine",steps:["Represent labelled observations in feature space.","Identify the separating hyperplane.","Find observations closest to the boundary.","Maximize margin while penalizing violations.","Use a kernel when a nonlinear boundary is needed."]},
    {name:"Decision Tree",steps:["Start with all observations at the root node.","Evaluate candidate feature splits.","Select the split with greatest impurity reduction.","Repeat recursively until a stopping rule is met.","Assign a class or numeric prediction to each leaf."]},
    {name:"PCA",steps:["Center the feature matrix.","Optionally standardize features.","Calculate the covariance matrix.","Find eigenvectors and rank them by eigenvalues.","Project observations onto selected principal components."]},
    {name:"k-Means",steps:["Choose k initial centroids.","Assign each point to its nearest centroid.","Recalculate each centroid as the mean of assigned points.","Repeat assignment and update steps.","Stop when assignments or centroids stabilize."]}
  ],

  scenarios: [
    {name:"kNN: number of neighbors",algorithm:"kNN",parameter:"k",min:1,max:15,value:5,unit:"neighbors",description:"Increasing k usually smooths the decision boundary but may blur small local patterns."},
    {name:"Naive Bayes: class prior",algorithm:"Naive Bayes",parameter:"Prior probability",min:0.1,max:0.9,value:0.5,unit:"probability",description:"A larger prior increases the starting probability of the selected class."},
    {name:"Linear regression: noise",algorithm:"Linear regression",parameter:"Noise standard deviation",min:0,max:10,value:2,unit:"units",description:"Higher noise makes observations less tightly concentrated around the underlying relationship."},
    {name:"Logistic regression: threshold",algorithm:"Logistic regression",parameter:"Decision threshold",min:0.1,max:0.9,value:0.5,unit:"threshold",description:"A higher threshold generally predicts the positive class less often."},
    {name:"SVM: regularization",algorithm:"SVM",parameter:"C",min:0.1,max:10,value:1,unit:"C",description:"Larger C penalizes training violations more strongly and can increase overfitting risk."},
    {name:"Decision tree: depth",algorithm:"Decision tree",parameter:"Maximum depth",min:1,max:12,value:4,unit:"levels",description:"Greater depth can capture complex patterns but can also increase variance."},
    {name:"Random forest: tree count",algorithm:"Random forest",parameter:"Number of trees",min:1,max:200,value:50,unit:"trees",description:"More trees can stabilize ensemble predictions, with greater computation cost."},
    {name:"PCA: retained components",algorithm:"PCA",parameter:"Components retained",min:1,max:4,value:2,unit:"components",description:"More components retain more information but reduce dimensionality less."},
    {name:"Manifold learning: neighborhood",algorithm:"Manifold learning",parameter:"Neighborhood size",min:2,max:30,value:8,unit:"neighbors",description:"Small neighborhoods emphasize local structure; larger neighborhoods include broader geometry."},
    {name:"k-Means: cluster count",algorithm:"k-Means",parameter:"Number of clusters",min:2,max:8,value:3,unit:"clusters",description:"Changing k changes the partition and within-cluster dispersion."}
  ],

  pythonExamples: [
    ["01 · Load Iris dataset",`from sklearn.datasets import load_iris
data = load_iris()
X, y = data.data, data.target
print(X.shape, data.target_names)`],
    ["02 · Train/test split",`from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)`],
    ["03 · Standardization",`from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)`],
    ["04 · kNN classifier",`from sklearn.neighbors import KNeighborsClassifier
model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train_scaled, y_train)
predictions = model.predict(X_test_scaled)`],
    ["05 · Logistic regression",`from sklearn.linear_model import LogisticRegression
model = LogisticRegression(max_iter=1000)
model.fit(X_train_scaled, y_train)`],
    ["06 · Decision tree",`from sklearn.tree import DecisionTreeClassifier
tree = DecisionTreeClassifier(max_depth=4, random_state=42)
tree.fit(X_train, y_train)`],
    ["07 · Random forest",`from sklearn.ensemble import RandomForestClassifier
forest = RandomForestClassifier(n_estimators=100, random_state=42)
forest.fit(X_train, y_train)`],
    ["08 · PCA",`from sklearn.decomposition import PCA
pca = PCA(n_components=2)
X_2d = pca.fit_transform(X_train_scaled)
print(pca.explained_variance_ratio_)`],
    ["09 · k-Means",`from sklearn.cluster import KMeans
clusters = KMeans(n_clusters=3, n_init=10, random_state=42)
labels = clusters.fit_predict(X_train_scaled)`],
    ["10 · Evaluation",`from sklearn.metrics import classification_report
print(classification_report(y_test, predictions))`]
  ],

  questions: [
    ["Which learning task uses labelled examples?","Supervised learning",["Supervised learning","Unsupervised learning","Dimensionality reduction","Clustering"],"Supervised learning learns a mapping from features to known targets."],
    ["What is a feature?","An input variable",["A model error","An input variable","A class label only","An optimizer"],"Features are measurable input variables used by a model."],
    ["What does a test set estimate?","Generalization to unseen data",["Training speed","Memory use","Generalization to unseen data","Number of features"],"A held-out test set estimates performance on unseen observations."],
    ["Which measure is common for regression loss?","Mean squared error",["Accuracy","Mean squared error","Recall","F1 only"],"MSE averages squared differences between actual and predicted values."],
    ["What does standardization usually produce?","Mean 0 and standard deviation 1",["Range 0 to 1","Mean 0 and standard deviation 1","Only positive values","Binary values"],"Z-score standardization centers and scales using training statistics."],
    ["Which algorithm uses nearest observations?","kNN",["PCA","kNN","Naive Bayes","Random forest"],"kNN bases predictions on nearby training observations."],
    ["Bayes theorem relates which quantities?","Prior, likelihood and posterior",["Slope and intercept","Prior, likelihood and posterior","Variance and covariance only","Precision and recall"],"Bayes theorem updates prior beliefs using observed evidence."],
    ["What does linear regression predict?","A continuous response",["A continuous response","Only image regions","Clusters","A probability threshold"],"Linear regression models a continuous target."],
    ["Which function maps logistic scores to 0–1?","Sigmoid",["ReLU","Softmax only","Sigmoid","Absolute value"],"The sigmoid maps a real-valued score into a probability-like value."],
    ["What does an SVM seek?","A maximum-margin boundary",["A maximum-margin boundary","A centroid","A principal component only","A missing value"],"SVMs seek a separating boundary with a large margin."],
    ["What is a decision-tree leaf?","A terminal prediction node",["A feature scaler","A terminal prediction node","A training fold","A distance metric"],"A leaf is a terminal node that produces a prediction."],
    ["Random forests combine what?","Multiple decision trees",["Multiple decision trees","Only linear equations","Only PCA axes","One nearest neighbor"],"Random forests aggregate predictions from many randomized trees."],
    ["What does PCA seek?","Directions of high variance",["Class labels","Directions of high variance","Missing values","Nearest centroids"],"PCA identifies orthogonal directions ordered by explained variance."],
    ["What is k-Means optimizing?","Within-cluster squared distances",["Classification accuracy","Within-cluster squared distances","Posterior probability","Tree depth"],"The k-Means objective is the sum of squared distances to assigned centroids."],
    ["What is data leakage?","Using information unavailable at prediction time",["Using information unavailable at prediction time","Scaling features","Splitting data","Choosing a metric"],"Leakage gives a model information it would not legitimately have at deployment."],
    ["Why use cross-validation?","To assess stability across data splits",["To increase the number of labels","To assess stability across data splits","To remove all bias","To guarantee perfect accuracy"],"Cross-validation evaluates performance across multiple train/validation partitions."],
    ["What does recall measure?","TP divided by TP plus FN",["TP divided by TP plus FP","TP divided by TP plus FN","TN divided by FP","FP divided by all"],"Recall measures the fraction of actual positives correctly identified."],
    ["What does precision measure?","TP divided by TP plus FP",["TP divided by TP plus FP","TP divided by TP plus FN","TN divided by all","FN divided by all"],"Precision measures the fraction of predicted positives that are correct."],
    ["What is overfitting?","Learning noise and training-specific patterns",["Learning noise and training-specific patterns","Underusing training data","Using too few features only","Having a small dataset only"],"An overfit model performs well on training data but generalizes poorly."],
    ["What does regularization do?","Penalizes model complexity",["Penalizes model complexity","Adds labels","Removes the test set","Guarantees no error"],"Regularization adds a penalty to discourage overly complex models."],
    ["What is a prior probability?","Belief before observing current evidence",["Belief after prediction","Belief before observing current evidence","A distance","A residual"],"A prior represents belief before incorporating the current evidence."],
    ["What is a hyperparameter?","A setting selected outside ordinary model fitting",["A learned coefficient only","A setting selected outside ordinary model fitting","A target value","A row index"],"Hyperparameters configure the learning procedure, such as tree depth."],
    ["Why scale features for distance-based models?","To prevent large-scale features dominating distances",["To remove labels","To prevent large-scale features dominating distances","To increase missing values","To change the target"],"Scaling makes feature magnitudes more comparable in distance calculations."],
    ["What is a principal component?","A direction in feature space",["A class label","A direction in feature space","A missing value","A confusion matrix cell"],"A principal component is an eigenvector direction of the covariance structure."],
    ["What does a confusion matrix summarize?","Actual versus predicted classes",["Actual versus predicted classes","Only regression residuals","Feature means","PCA eigenvalues"],"It counts predictions by actual and predicted class."],
    ["What is a manifold embedding used for?","Representing nonlinear structure in fewer dimensions",["Encrypting data","Representing nonlinear structure in fewer dimensions","Estimating a regression intercept","Imputing all values"],"Manifold methods aim to preserve aspects of neighborhood or geometric structure."],
    ["What does a learning rate control?","Step size in optimization",["Number of classes","Step size in optimization","Dataset size","Number of features"],"The learning rate scales parameter updates during optimization."],
    ["What is a false positive?","Negative case predicted as positive",["Positive case predicted negative","Negative case predicted as positive","Correct negative","Correct positive"],"A false positive is an incorrect positive prediction."],
    ["What is a pipeline useful for?","Chaining preprocessing and model steps",["Replacing validation","Chaining preprocessing and model steps","Creating labels automatically","Guaranteeing fairness"],"Pipelines keep transformations and estimators together consistently."],
    ["What should be documented for a dataset?","Source, license and relevant limitations",["Only its filename","Source, license and relevant limitations","Only its row count","No metadata"],"Provenance and limitations support reproducibility and responsible use."]
  ]
};
