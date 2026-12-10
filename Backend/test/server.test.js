const {request} = require('supertest');

const app = require('../app');

describe("Server Route Check",()=>{
test('Get Route Test',async()=>{
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe('Get Route is Working !!')
})
test('POST Route Test',async()=>{
    const response = await request(app).post('/');
    expect(response.statusCode).toBe(200);
     expect(response.body.message).toBe('Post Route is Working !!')
})
test('PUT Route Test',async()=>{
    const response = await request(app).put('/');
    expect(response.statusCode).toBe(200);
     expect(response.body.message).toBe('Put Route is Working !!')
})
test('DELETE Route Test',async()=>{
    const response = await request(app).delete('/');
    expect(response.statusCode).toBe(200);
     expect(response.body.message).toBe('Delete Route is Working !!')
})
})

