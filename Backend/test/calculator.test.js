const {add,sub,mul,div} = require('./calculator')

test("Add 2 numbers ",()=>{
    expect(add(10,20)).toBe(30);

})

test("Sub 2 numbers ",()=>{
    expect(sub(10,20)).toBe(-10);

})

test("Mul 2 numbers ",()=>{
    expect(mul(10,20)).toBe(200);

})

test("Div 2 numbers ",()=>{
    expect(div(20,10)).toBe(2);

})

test('Check Array', () => {
    const course = ['React', 'Express', 'MongoDB'];
    expect(course).toContain('React');
});
test('Check String',()=>{
      expect('React Library').toContain('React');
})

test('Check Values', () => {
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(10).toEqual(10);
    expect(0,3).toBe(0.3);

});