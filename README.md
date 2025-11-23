
# User CRUD Microservice – Serverless (AWS Lambda + DynamoDB)

A fully serverless backend that manages user data with AWS Lambda, API Gateway, and DynamoDB using the Serverless Framework.

This service performs **Create, Read, Update, Delete** operations on users without managing any servers.

---

## 1. What This Service Does

This microservice allows:

- Create a new user
- Get a user by ID
- Get all users
- Update an existing user
- Delete a user

Everything runs **on-demand** using AWS Lambda, which means:

- No servers to maintain 
- Pay only when API runs 
- Auto-scales automatically 

---

## 2. Architecture Overview

```
Client → API Gateway → Lambda Functions → DynamoDB (users table)
```

### Components Used

| Service | Purpose |
|---|---|
| AWS Lambda | Executes CRUD logic |
| API Gateway | Exposes REST endpoints |
| DynamoDB | Stores user records |
| Serverless Framework | Deploys and manages infrastructure |

---

## 3. Project Folder Structure

```
.
├── src/
│   ├── handlers/
│   │   ├── createUser.js
│   │   ├── getUser.js
│   │   ├── getAllUsers.js
│   │   ├── updateUser.js
│   │   └── deleteUser.js
│   ├── db/
│   │   ├── dynamoClient.js
│   ├── services/
│   │   ├── uerServices.js
│   ├── utils/
│   │   └── response.js
│   │   └── validation.js
├── serverless.yml
├── package.json
└── README.md
```

---

## 4. DynamoDB Table Structure

**Table Name:** `users-table`

| Field | Type | Notes |
|---|---|---|
| id | String (Partition Key) | Unique UUID |
| name | String | User name |
| email | String | Must be unique |
| createdAt | String | Timestamp |
| updatedAt | String | Timestamp |

---

## 5. API Endpoints

### Create User

```
POST /users
```

Body:
```json
{
  "name": "John Doe",
  "email": "john@gmail.com"
}
```

### Get User by ID

```
GET /users/{id}
```

### Get All Users

```
GET /users
```

### Update User

```
PUT /users/{id}
```

Body (partial allowed):
```json
{
  "name": "New Name"
}
```

### Delete User

```
DELETE /users/{id}
```

---

## 6. How Serverless Deploys Everything

1. `serverless.yml` defines Lambda + API + DynamoDB
2. Run:
   ```
   sls deploy
   ```
3. Serverless automatically:
   - Creates Lambda functions
   - Links them to API Gateway routes
   - Creates DynamoDB table
   - Outputs live API URL

---

## 7. Local Development & Testing

### Install dependencies

```
npm install
```

### Invoke locally

```
sls invoke local -f createUser --path data.json
```

### Start offline mode

```
sls offline
```

---

## 8. Environment Variables

Add in `.env`:

```
USERS_TABLE=users-table
AWS_REGION=ap-south-1
```

---

## 9. Common Update Error (Important for Interview)

If DynamoDB update fails with:

```
ValidationException: ExpressionAttributeValues missing
```

Fix:

```js
const params = {
  TableName: USERS_TABLE,
  Key: { id },
  UpdateExpression: "set #name = :name",
  ExpressionAttributeNames: { "#name": "name" },
  ExpressionAttributeValues: { ":name": name },
  ReturnValues: "UPDATED_NEW"
};
```

---

## 10. Deployment

### Deploy to AWS

```
sls deploy
```

### Remove deployment

```
sls remove
```

---

