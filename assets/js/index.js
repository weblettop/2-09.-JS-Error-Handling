'use strict'
// 1. Для рекурсивної функції піднесення числа до степеня pow(base, exponent) реалізувати валідацію значень, що передаються, і генерацію помилок відповідних типів.
// Виклик функції вкласти в блок try з відловом виняткових ситуацій (помилок) різних типів з оповіщенням користувача про тип помилки.

/**
 * 
 * @param {number} base 
 * @param {number} exponent 
 * @returns {number} respond
 * @throws {TypeError} it is not number
 * @throws {RangeError} Is not integer
 * @throws {SyntaxError} Function requires exactly 2 arguments
 */
 
function pow(base, exponent) {
  if (arguments.length !== 2) {
    throw new SyntaxError('Function requires exactly 2 arguments')
  }
  if (typeof base !== 'number' || typeof exponent !== 'number') {
    throw new TypeError('Is not number')
  }

  if (!Number.isInteger(exponent) || exponent < 0) {
    throw new RangeError('Is not integer')
  }

  if (exponent === 0) {
    return 1
  }

  return base * pow(base, exponent - 1)
}

setTimeout(() => {
  try {
    console.log(pow(20, 3))
    console.log(pow(20, '..'))
    console.log(pow(20, 2.5))
    console.log(pow(2))
  } catch (err) {
        if (err instanceof TypeError) {
            console.error('TypeError:', err.message)
        } else if (err instanceof RangeError) {
            console.error('RangeError:', err.message)
        } else if (err instanceof SyntaxError) {
            console.error('SyntaxError:', err.message)  
        } else {
            console.error('Unexpected error:', err.message)
        }
    }finally {
    console.log("It's correct")
  }
}, 100)

// 2. *Реалізувати функцію для валідації імейлу. Імейл має бути рядком і містити символ "@", цей символ не має бути першим або останнім. Функція має повертати відвалідований імейл або викидати помилку, якщо імейл не валідний.
/**
 * 
 * @param {string} string with email 
 * @returns {string} valid email
 * @throws {TypeError} it is not string
 * @throws {RangeError} It is the strind empty
 * @throws {SyntaxError} incorrect location
 */

 function validator(email) {
  if (typeof email !== 'string') {
    throw new TypeError('Email must be a string');
  }

  if (email.trim() === '') {
    throw new RangeError('Email cannot be empty');
  }

  if (!email.includes('@')) {
    throw new SyntaxError('Email must contain "@" symbol');
  }

  const atIndex = email.indexOf('@');
  if (atIndex === 0 || atIndex === email.length - 1) {
    throw new SyntaxError('Symbol "@" cannot be first or last');
  }

  return email;
}

try{
console.log(validator('email2025@com'))
console.log(validator())
console.log(validator('email2025com'))
console.log(validator('@email2025com'))
console.log(validator('email2025com@'))

 }

 catch(err){
if (err instanceof TypeError) {
            console.error('TypeError:', err.message)
        } else if (err instanceof RangeError) {
            console.error('RangeError:', err.message)
        } else if (err instanceof SyntaxError) {
            console.error('SyntaxError:', err.message)  
        } else {
            console.error('Unexpected error:', err.message)
        }
    }finally {
     console.log('Validation finished ');
  }
 