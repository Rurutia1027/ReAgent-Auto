# Testing 

## Contract testing
Contract testing checks that services, such as the front end and back end, still agree on request and response formats. It runs during development and in CI, before code is merged. 

## API integration 
API integration testing calls the APIs directly and verifies how they work with databases and other dependencies. It mainly runs during development and in CI. 

## Event-driven 
Event-driven testing confirm that messages are published, consumed and produce the expected result, such as a document being indexed after upload. It usually runs in CI and the test environments. 

## Gray-box E2E testing 
Gray-box E2E testing drives a critical flow through the UI and then verifies the backend state. It fits the test and staging environments. 


## Observability-driven testing 
Observability-driven testing uses logs, metrics and traces to check what happens inside the system, such as whether retrieval ran before the model was called. It is used in staging and production. 

## Data reconciliation 
Data reconciliation compares data across stores, for example documents in the database against entries int he vector store. It applies during data migraiton and ongoing production operations. 

## Synthetic 
Synthetic monitoring runs a few key user flows on a schedule to catch availability problems early. It belongs mainly in production. 

## Chaos engineering 
Chaos engineering deliverately introduces failures to see whether the system stays stable and recovers. Teams usually start in staging and move to production once they are conficent. 

## Offline AI evaluation 
Offline Ai evaluation scores the system against a prepared dataset to judge retrieval and answer quality. It runs during development and in CI whenever prompts, models for retrieval strategies change. 

## Online AI evaluation 
Online AI evaluation measures quality using real traffic and user feedback. It takes place during canary release and in production. 
