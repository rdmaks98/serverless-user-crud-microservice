import { dynamo } from "../db/dynamoClient.js";
import { PutCommand, GetCommand, UpdateCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";


const TABLE = process.env.USER_TABLE || 'UsersTest';


export const createUser = async (payload) => {
    const user = {
        userId: uuidv4(),
        name: payload.name,
        email: payload.email,
        dob: payload.dob,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };


    await dynamo.send(new PutCommand({ TableName: TABLE, Item: user }));
    return user;
};


export const getUserById = async (id) => {
    const res = await dynamo.send(new GetCommand({ TableName: TABLE, Key: { userId: id } }));
    return res.Item;
};


export const updateUserById = async (id, updates) => {
    const allowed = ["name", "email", "dob"];
    const keys = Object.keys(updates).filter((k) => allowed.includes(k));

    if (keys.length === 0) return null;

    const ExpressionAttributeNames = {};
    const ExpressionAttributeValues = {};
    let updateExpParts = [];

    keys.forEach((k, idx) => {
        ExpressionAttributeNames[`#${k}`] = k;
        ExpressionAttributeValues[`:${k}`] = updates[k];
        updateExpParts.push(`#${k} = :${k}`);
    });

    // Always update updatedAt
    ExpressionAttributeNames["#updatedAt"] = "updatedAt";
    ExpressionAttributeValues[":updatedAt"] = new Date().toISOString();
    updateExpParts.push(`#updatedAt = :updatedAt`);

    const UpdateExpression = `SET ${updateExpParts.join(", ")}`;

    const res = await dynamo.send(
        new UpdateCommand({
            TableName: TABLE,
            Key: { userId: id },
            UpdateExpression,
            ExpressionAttributeNames,
            ExpressionAttributeValues,
            ReturnValues: "ALL_NEW",
        })
    );

    return res.Attributes;
};


export const deleteUserById = async (id) => {
    await dynamo.send(new DeleteCommand({ TableName: TABLE, Key: { userId: id } }));
    return { userId: id };
};