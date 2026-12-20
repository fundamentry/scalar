## 5.0.1

### 🩹 Fixes

- speed up 'split', 'join' and character parsing ([e0f05cf](https://github.com/fundamentry/scalar/commit/e0f05cf))

# 5.0.0

### 🚀 Features

- add 'NonNegativeInteger' scalar ([7dbd4dc](https://github.com/fundamentry/scalar/commit/7dbd4dc))
- add 'PositiveInteger' scalar ([63c3ae5](https://github.com/fundamentry/scalar/commit/63c3ae5))
- make 'CodePoint' and 'Surrogate' discrete ([24b0cb9](https://github.com/fundamentry/scalar/commit/24b0cb9))
- add 'UnicodeScalarValue' scalar ([c1fe1f2](https://github.com/fundamentry/scalar/commit/c1fe1f2))
- ⚠️  allow surrogates in 'CodePoint' ([206a35e](https://github.com/fundamentry/scalar/commit/206a35e))
- add 'join' to the code point scalars ([231d9a0](https://github.com/fundamentry/scalar/commit/231d9a0))

### ⚠️  Breaking Changes

- allow surrogates in 'CodePoint'  ([206a35e](https://github.com/fundamentry/scalar/commit/206a35e))

## 4.4.1

### 🩹 Fixes

- pass '--prod' to 'pnpm audit' ([038fc11](https://github.com/fundamentry/scalar/commit/038fc11))

### 🔥 Performance

- compute the character once in 'CodePoint.category' ([bc7dc1d](https://github.com/fundamentry/scalar/commit/bc7dc1d))

## 4.4.0

### 🚀 Features

- add 'category' to 'CodePoint' ([c6643a9](https://github.com/fundamentry/scalar/commit/c6643a9))

## 4.3.0

### 🚀 Features

- add 'Surrogate' scalar ([44f75b9](https://github.com/fundamentry/scalar/commit/44f75b9))

## 4.2.0

### 🚀 Features

- add 'split', 'isValid', 'isSurrogate', 'isAscii' and 'notation' to 'CodePoint' ([71cc91b](https://github.com/fundamentry/scalar/commit/71cc91b))

## 4.1.0

### 🚀 Features

- add 'decrement' to 'Integer' ([2614e33](https://github.com/fundamentry/scalar/commit/2614e33))
- implement 'Discrete' on 'Integer' ([ba88b28](https://github.com/fundamentry/scalar/commit/ba88b28))

# 4.0.0

### 🚀 Features

- ⚠️  migrate to '@fundamentry/trait' 3.0.0 ([b4f14b5](https://github.com/fundamentry/scalar/commit/b4f14b5))

### ⚠️  Breaking Changes

- migrate to '@fundamentry/trait' 3.0.0  ([b4f14b5](https://github.com/fundamentry/scalar/commit/b4f14b5))

## 3.1.0

### 🚀 Features

- add 'Integer' scalar ([234b8c6](https://github.com/fundamentry/scalar/commit/234b8c6))

### 🩹 Fixes

- normalise -0 to 0 in numeric scalars ([a84e47b](https://github.com/fundamentry/scalar/commit/a84e47b))

# 3.0.0

### 🚀 Features

- implement 'Equatable' trait on 'Scalar' ([8089f31](https://github.com/fundamentry/scalar/commit/8089f31))

# 2.0.0

### 🚀 Features

- ⚠️  export scalar classes from the package root ([7170525](https://github.com/fundamentry/scalar/commit/7170525))

### 🩹 Fixes

- exclude test files from the published package ([edc73ef](https://github.com/fundamentry/scalar/commit/edc73ef))
- resolve internal imports to compiled declarations for consumers ([71a3933](https://github.com/fundamentry/scalar/commit/71a3933))

### ⚠️  Breaking Changes

- export scalar classes from the package root  ([7170525](https://github.com/fundamentry/scalar/commit/7170525))

## 1.2.0

### 🚀 Features

- accept a character string in 'CodePointScalar.of' ([47199c0](https://github.com/fundamentry/scalar/commit/47199c0))

## 1.1.1

### 🩹 Fixes

- expose exports correctly ([793871f](https://github.com/fundamentry/scalar/commit/793871f))

## 1.1.0

### 🚀 Features

- implement 'CodePointScalar' ([f3dea48](https://github.com/fundamentry/scalar/commit/f3dea48))
- export scalar factory functions ([ba6de94](https://github.com/fundamentry/scalar/commit/ba6de94))

# 1.0.0

### 🚀 Features

- initialise project ([57e6a6e](https://github.com/fundamentry/scalar/commit/57e6a6e))