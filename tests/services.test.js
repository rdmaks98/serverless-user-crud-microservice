import { mockClient } from "aws-sdk-client-mock";
import { DynamoDBDocumentClient,PutCommand, GetCommand, UpdateCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";
import * as service from "../src/services/userServices.js";

const ddbMock = mockClient(DynamoDBDocumentClient);

beforeEach(() => ddbMock.reset());

test("createUser: returns created user", async () => {
  ddbMock.on(PutCommand).resolves({});
  const payload = { name: "Test", email: "a@b.com", dob: "2000-01-01" };
  const user = await service.createUser(payload);
  expect(user).toHaveProperty("userId");
  expect(user.name).toBe("Test");
});

test("getUserById: returns user", async () => {
  const item = { userId: "id1", name: "A" };
  ddbMock.on(GetCommand).resolves({ Item: item });
  const res = await service.getUserById("id1");
  expect(res).toEqual(item);
});

test("updateUserById: returns updated user", async () => {
  const attrs = { userId: "id1", name: "New" };
  ddbMock.on(UpdateCommand).resolves({ Attributes: attrs });
  const res = await service.updateUserById("id1", { name: "New" });
  expect(res).toEqual(attrs);
});

test("deleteUserById: resolves", async () => {
  ddbMock.on(DeleteCommand).resolves({});
  await expect(service.deleteUserById("id1")).resolves.toEqual({ userId: "id1" });
});
