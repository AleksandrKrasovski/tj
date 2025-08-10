# Functional JavaScript Testing

## Sources

* [youtube](https://youtu.be/y2emL1fMRyY?si=xP3a-kRRGIX-vo8N)
  * "Тестирование JavaScript от А до Я..."
    * `Jest`
    * `React Testing Library`
    * `e2e`
    * `screenshot`
* код на [github](https://github.com/utimur/js-testing-course)

## Introduction

|`Functional` Testing|`Non Functional` Testing|
|:-------------------|:-----------------------|
|`Purpose`: Verifies that each function and feature of the software performs according to the specified requirements. It answers the question, `Does the system do what it's supposed to do?`|`Purpose`: Evaluates how well the system performs in terms of attributes that are not directly related to its specific functions but are crucial for user experience and system stability. It answers the question, `How well does the system perform what it's supposed to do?`|
|`Focus`: Core functionality, user interactions, and system behavior.|`Focus`: Performance, scalability, security, usability, reliability, maintainability, and compatibility.|
|`Examples`: Unit testing, integration testing, system testing, user acceptance testing (UAT), regression testing.|`Examples`: Performance testing (load, stress, volume), security testing, usability testing, compatibility testing, reliability testing.|
|`Metrics`: Pass/fail for specific functionalities.|`Metrics`: Response times, throughput, error rates, security vulnerabilities, ease of use.|
---
* `Functional` JavaScript Testing
  * `Testing pyramid` :small_red_triangle: `Stack Technologies`˥
    * `e2e` (`End-To-End`) 
      * means `min` testing
        * `WebdriverIO` framework with `cypress`, `puppeteer`, `hermione` libs
    * `Integration`
      * means `more` testing
        * `React Testing Library` for `React Router Dom` + `Redux`
    * `screenshot`
      * means `even more` testing
        * `storybook` workshop
          * where frontenders can build and experiment with their `UI` components `outside` of the App
      * `loki` tool for `storybook`
    * `Unit` (модульное)
      * means `max` testing
        * `Jest` framework for `Javascript` `Apps`

## 1 `Jest` (06:30)

### Introduction

* [Jest](https://jestjs.io) is a JavaScript `testing framework`
  * `Unit Testing`
    * Testing individual units or components of code in isolation.
  * `Integration Testing`
    * Testing the interaction between different units or components.
  * `Snapshot Testing`
    * Capturing a snapshot of a component's rendered output and comparing it against future renders to detect unintended changes.
  * `Mocking`
    * Creating mock functions or modules to control dependencies and isolate the code under test.
  * `Asynchronous Testing`
    * Supporting testing of asynchronous code using promises or async/await.
  * `Code Coverage Reporting`
    * Providing insights into how much of the codebase is covered by tests.

### Extentions

* `GitHub Copilot` is disable
* `Jest Snapshot Language Support` is installed
* `Jest Runner` will be installed later

### Init

* `npm init -y`
  * ./`package.json`
* `npm i -D jest@27.4.7`
  * in the video there is `jest` of -v `27.4.7`
  * a lot of `npm WARN` about `deprecated` (do anything 😄)
  * look at ./`package.json`
    ```json
    {
      //...,
      "scripts": {
        "test": "jest"
      },
      //...,
      "devDependencies": {
        "jest": "^27.4.7"
      }
    }
    ```
  * ./`package-lock.json`
  * ./`node_modules`
* `npm run test`
  * result: ok
    ```bash
    > projctNamey@version test
    > jest
    No tests found...
    testMatch: - 0 matches
      **/__tests__/**/*.[jt]s?(x),
      **/?(*.)+(spec|test).[tj]s?(x)
    testPathIgnorePatterns: - 2 matches
      /node_modules/
    testRegex: - 0 matches
    ``` 
* `DeepSeek` about `regex`
  * Эти шаблоны (globs) используются в инструментах для тестирования `JavaScript`/`TypeScript` (`Jest`, `Vitest` и др.) для автоматического поиска тестовых файлов:
    * 1. `**/__tests__/**/*.[jt]s?(x)`
      * Этот шаблон ищет тестовые файлы внутри директорий с именем `__tests__` (стандартное соглашение для `Jest`).
        * `**/` : Находит любую вложенную директорию (рекурсивно) начиная с корня проекта.
        * `__tests__/` : Точное совпадение с директорией с именем `__tests__`.
        * `**/` : Рекурсивно ищет внутри `__tests__` и всех её поддиректорий.
        * `*` : Любое имя файла (расположенное до точки).
        * `.[jt]` : Буква `j` или `t` после точки (соответствует `.j`, `.t`).
        * `s` : Буква `s` (соответствует `.js`, `.ts`).
        * `?(x)` : Опциональное (может быть или нет) расширение `x` (соответствует `.js`, `.jsx`, `.ts`, `.tsx`).
          * `?()` : означает "`0 или 1 вхождение`".
          * `x` - буква `x`.
      * Что соответствует:
        * `src/__tests__/utils.test.ts`
        *` __tests__/components/Button.spec.jsx`
        * `project/services/__tests__/deep/nested/service.test.js`
        * `__tests__/index.ts`
      * Что НЕ соответствует:
        * `src/utils.test.js` (не в `__tests__`)
        * `tests/service.spec.js` (директория `tests`, а не `__tests__`)
        * `__tests__/config.json` (не `.js/.ts/.jsx/.tsx`)
    * 2. `**/?(*.)+(spec|test).[tj]s?(x)`
      * Этот шаблон ищет файлы, чьи имена заканчиваются на `.spec` или `.test`, независимо от их расположения в проекте. Использует расширенный синтаксис `glob` (`extglob`).
        * `**/` : Рекурсивно ищет во всех вложенных директориях.
        * `?(*.)` : Расширенный `glob` (`extglob`):
          * `?(...)` : означает "`0 или 1 вхождение`".
          * `*` : Любое количество любых символов.
          * `.` : Точка.
          * Итог: `?(*.)` соответствует:
            * Пустой строке (если файл начинается прямо с `spec`/`test`).
            * Любому имени файла, заканчивающемуся на точку (если перед `spec`/`test` есть имя и точка).
        * `+(spec|test)` : Расширенный `glob` (`extglob`):
          * `+(...)` : "`1 или более вхождений` паттерна внутри".
          * `spec|test` : Слово `spec` или `test`.
        * `.` : Точка.
        * `[tj]` : Буква `t` или `j` (соответствует `.js`, `.ts`).
        * `s` : Буква `s`.
        * `?(x)` : Опциональное расширение `x` (соответствует `.js`, `.jsx`, `.ts`, `.tsx`).
      * Что соответствует:
        * `src/utils.test.ts`
        * `components/Button.spec.jsx`
        * `services/auth.spec.js`
        * `old.test.js`
        * `project/src/deep/nested/module.test.tsx`
        * `spec.ts` (совпадение с `?(*.) `как пустой строкой + `spec`)
        * `test.jsx` (совпадение с `?(*.)` как пустой строкой + `test`)
      * Что НЕ соответствует:
        * `src/__tests__/config.json` (не `.js`, `.ts`, `.jsx`, `.tsx`)
        * `test-results.xml` (не `.spec.js`, `.test.js` и т.д.)
        * `specs.txt` (не `.js`, `.ts`, `.jsx`, `.tsx`)
  * Важно:
    * `extglob`: Второй паттерн использует расширенный синтаксис. Инструменты вроде `Jest`/`Vitest`/`Karma` поддерживают его по умолчанию. В простых оболочках может потребоваться включить опцию `extglob`.
    * `Экранирование`: При использовании в `package.json` (например, в `jest.testMatch`) эти строки часто нужно экранировать кавычками, так как символы `*, ?, (, )` могут интерпретироваться оболочкой (`shell`):
      ```json
      "testMatch": [
        "**/__tests__/**/*.[jt]s?(x)",
        "**/?(*.)+(spec|test).[tj]s?(x)"
      ]
      ```
    * `JSX`/`TSX`: Опция `?(x)` позволяет находить тесты как для обычного `JS`/`TS`, так и для файлов, содержащих `JSX`/`TSX` (`React`-компоненты).
    * Выбор паттерна:
      * Используйте первый (__tests__), если предпочитаете структуру с отдельной директорией для тестов.
      * Используйте второй (*.spec.* / *.test.*), если предпочитаете держать тестовый файл рядом с тестируемым модулем.
      * Часто в конфигурации (например, Jest) указывают оба паттерна, чтобы покрыть оба подхода к организации тестов.

### Funs

* `jest` [methods](https://jestjs.io/docs/api#methods)
* GLOBALS
  * `describe()`
    * `beforeEach()`
    * `beforeAll()`
    * `test()` method runs a test (`https://jestjs.io/docs/api#testname-fn-timeout`)
    * `afterEach()`
    * `afterAll()`
* `ESPECT` wrapped in `test()` GLOBAL method
  * `expect()`
    * `.toBe()`
    * `.toEqual()`
    * `.toBeLessThan()`
    * `.toBeGreaterThan()`
    * `.toMatchSnapshot()`
* `MODIFIERS`
  * `.not`
    * `.not.toBeUnderfined()`
* `MOCK` modules
  * `mock` - издеваться
  * jest object / [mock-modules](https://jestjs.io/docs/jest-object#mock-modules)
    * `jest.spyOn(object, methodName)` mock-module
* Functions
  * `validateValue`
    * `src`/`validateValue`/
      * `validateValue.js`
        * do not use `webpack` for simplicity
          * `module.exports = validateValue;`
          * `const validateValue = require('./validateValue.js')`
            * `require` требовать
      * `validateValue.test.js`
        ```js
        describe('testGroupName', () => {
          test('testName', () => {
            expect(funcName(value)).toBe(boolean);
          })
          ...
        })
        ``` 
    * `npm run test`
      * Jest terminal: ok
        ```bash
        > 0_ulbi_tv_jest_my@1.0.0 test
        > jest

          PASS  src/validateValue/validateValue.test.js
            ✓ Value validation (1 ms)

        Test Suites: 1 passed, 1 total
        Tests:       5 passed, 5 total
        Snapshots:   0 total
        ```
  * `mapArrToString`
    * src/`mapArrToString`/
      * `mapArrToString.js`
      * `mapArrToString.test.js`
  * `video`
    * src/`video`/
      * `video.js`
        * [jest.spyOn(object, methodName)](https://jestjs.io/docs/jest-object#jestspyonobject-methodname)
        ```js
        //video.js
        const video = {
          play() {
            return true;
          },
        };
        ```
      * `video.test.js`
        ```js
        //video.test.js
        test('plays video', () => {            
          /* `video` object and its `play` method are mocked by `.spyOn` method of `jest` object */
          const spy = jest.spyOn(video, 'play');
          //...
          expect(spy).toHaveBeenCalled();
          //...
        });
        ```
  * `square`
    * src/`square`/
      * `square.js`
        ```js
        //square.js
        const square = (num) => {
          //...
          return Math.pow(num, 2)
        }
        ```
      * `square.test.js`
        ```js
        //square.test.js
        describe('square calculation', () => {
          test('Called Times equals 1', () => {
            /* `Math` object and its `.pow` method are mocked by `.spyOn` method of `jest` object */
            const spyMathPow = jest.spyOn(Math, 'pow');
            square(2);
            expect(spyMathPow).toHaveBeenCalledTimes(1);
          })
        })
        ```
* Async Functions
  * `delay`
    * src/`delay`/
      * `delay.js`
        * run `delay` function (before uncommited)
          * `Safari`: `Run` -> `Run Without Debugging`
            ```bash
            .../.nvm/versions/node/v17.4.0/bin/node ./src/delay/delay.js
            10
            ``` 
          * NOTE: in terminal `10` appears 2000 ns later
      * `delay.test.js`
  * `getData`
    * `axios`
      * AI Overview
        * `Axios` is a `HTTP client` used for making requests
          * `Fetching Data` (`GET Request`)
            ```js
            import axios from 'axios';

            axios.get('https://api.example.com/data')
              .then(response => {
                // Access the fetched data from response.data
                console.log(response.data);
              })
              .catch(error => {
                // Handle any errors that occur during the request
                console.error('Error fetching data:', error);
              });
            ```
          * `Sending Data` (`POST Request`)
            ```js
            import axios from 'axios';

            const newData = {
              name: 'John Doe',
              email: 'john.doe@example.com'
            };

            axios.post('https://api.example.com/users', newData)
              .then(response => {
                // Handle the successful response, e.g., log the created user
                console.log('User created:', response.data);
              })
              .catch(error => {
                // Handle errors during the POST request
                console.error('Error creating user:', error);
              });
            ```
      * `npm i axios@0.25.0`
    * `jsonplaceholder`
      * [jsonplaceholder](https://jsonplaceholder.typicode.com)
        * use `/users` resources
          * copy the `https://jsonplaceholder.typicode.com/users` link
          * code snippet
            ```json
            [
              {
                "id": 1,
                "name": "Leanne Graham",
                "username": "Bret",
                "email": "Sincere@april.biz",
                "address": {
                  "street": "Kulas Light",
                  "suite": "Apt. 556",
                  "city": "Gwenborough",
                  "zipcode": "92998-3874",
                  "geo": {
                    "lat": "-37.3159",
                    "lng": "81.1496"
                  }
                },
                "phone": "1-770-736-8031 x56442",
                "website": "hildegard.org",
                "company": {
                  "name": "Romaguera-Crona",
                  "catchPhrase": "Multi-layered client-server neural-net",
                  "bs": "harness real-time e-markets"
                }
              },
              //...
            ]
            ``` 
          * `JSONPlaceholder` comes with a set of 6 common `resources`:
            * `/users` -10 users
            * `/posts` - 100 posts
            * `/comments` - 500 comments
            * `/albums`	- 100 albums
            * `/photos`	- 5000 photos
            * `/todos` - 200 todos
    * src/`getData`/
      * `getData.js`
      * `getData.test.js`
        * `jest.mock()`
          * `AI` Overview
            * `jest.mock()` is a function used to `mock`'s `modules`, `classes`, or `functions`
            * `jest.mock()` works as
              * `jest.mock('moduleName')` automatically mocks all exports of `moduleName`. This replaces the actual module with an "automatic mock" where all its exported functions become Jest mock functions that record calls and can be configured to return specific values.
                ```js
                // myModule.js
                export const fetchData = () => 'real data';

                // myTest.test.js
                import { fetchData } from './myModule';
                jest.mock('./myModule'); // Mocks the entire module

                test('should fetch mocked data', () => {
                  fetchData.mockReturnValue('mocked data');
                  expect(fetchData()).toBe('mocked data');
                });
                ```
              * `Manual Mocks`: you can create a `manual mock` to define the exact behavior of the mocked module
                ```js
                // src/utils/api.js
                export const callApi = () => 'real api call';

                // src/__mocks__/utils/api.js
                export const callApi = jest.fn(() => 'mocked api call');

                // src/myComponent.test.js
                import { callApi } from './utils/api';

                test('should use mocked api', () => {
                  expect(callApi()).toBe('mocked api call');
                });
                ```
              * Mocking with a Factory Function: You can provide a factory function as the second argument to jest.mock() to define the mock's implementation directly within the test file.
              ```js
              jest.mock('./myModule', () => ({
                fetchData: jest.fn(() => 'custom mocked data'),
              }));
              ``` 
              * Bypassing Mocks: If you need to access the original implementation of a module that has been mocked, you can use jest.requireActual('moduleName'). This is useful for selectively mocking parts of a module while retaining others.
              ```js
              jest.mock('node-fetch');
              const { Response } = jest.requireActual('node-fetch');
              ```
        * `expect(data).toMatchSnapshot()`
          * code snippet
            ```js
            describe('getData', () => {
              //...
              test('Correct*Value', async () => {
                //...;
                expect(data).toMatchSnapshot();
              })
            })
            ```
          * get src/getData/
            * `__snapshots__`/
              * `getData.test.js.snap`
                ```js
                // Jest Snapshot v1, https://goo.gl/fbAQLP
                exports[`getData Correct*Value 1`] = `
                  Array ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
                ```
          * change `return` in the `getData.js`
            * for example
              ```js
              //...
              const getData = async () => {
                try {
                  //...;
               // return mapArrToString(usersId)
                  return usersId
                } catch (e) {

                }
              }
              ```
            * get
              ```bash
              [{
              	"resource": ".../src/getData/getData.test.js",
              	"owner": "Jest (projectName))",
              	//...,
              	"message": "getData > Correct*Value > Error: 
                  expect(received).toEqual(expected)
                    //...,
                    Array ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
                    Array [1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]
              	"source": "Jest",
              	//...
              }]
              ``` 

## 2 React Testing Library (37:15)



## 3 e2e
## 4 Screenshot