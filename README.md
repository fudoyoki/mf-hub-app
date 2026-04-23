# MF Hub App

**Module Federation Host** - loads remote micro-frontends at runtime.

Built with **TypeScript** for type safety.

## 🚀 Quick Start

```bash
npm install
npm start
```

Runs on **http://localhost:3000**

## 📋 Requirements

The **remote app must be running first** on port 3001 for Module Federation to work.

## 🔧 Configuration

See `webpack.config.js`:

```js
remotes: {
  remoteApp: 'remoteApp@http://localhost:3001/remoteEntry.js',
}
```

To add more remote apps:
1. Add them to the `remotes` object
2. Import them in `src/App.jsx` like: `import('remoteName/Component')`

## 📦 What It Does

- Serves as the shell/container app
- Dynamically loads remote apps without iframes
- Shares React/ReactDOM as singletons
- Provides navigation between home and loaded apps

## 🌐 Production

For production, update the remote URL in `webpack.config.js` to point to your deployed remote app.
