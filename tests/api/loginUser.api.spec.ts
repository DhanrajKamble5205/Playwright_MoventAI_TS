import { test, expect } from "@playwright/test";
import constants from "../../data/constants.json";
import TestData from "../../data/test-data";

test.describe('Create user',() => {
    test('Create user using post api request', async({request},testInfo) =>{
        const envConfig = testInfo.project.use as any;

        const res = await request.post(`${envConfig.baseURL}${constants.MOVENT_API_ENDPOINT.login_Post_api}`,
            {
                data:{
                    email: TestData.loginUserApi()[0].email,
                    password: TestData.loginUserApi()[0].password,
                }
            }
        );
        expect(res.status()).toBe(200);
    })
})