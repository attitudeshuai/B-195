import { createApp } from 'vue'
import Confirm from '../components/Confirm.vue'

const confirm = (options) => {
    return new Promise((resolve, reject) => {
        // 创建容器
        const container = document.createElement('div')
        document.body.appendChild(container)

        // 创建组件实例
        const app = createApp(Confirm, {
            ...options,
            onConfirm: () => {
                app.unmount()
                document.body.removeChild(container)
                resolve(true)
            },
            onCancel: () => {
                app.unmount()
                document.body.removeChild(container)
                resolve(false)
            },
            onClose: () => {
                app.unmount()
                document.body.removeChild(container)
            }
        })

        app.mount(container)
    })
}

// 便捷方法
confirm.warning = (message, title = '警告') => {
    return confirm({ message, title, icon: '⚠️' })
}

confirm.danger = (message, title = '危险操作') => {
    return confirm({ message, title, icon: '🚨' })
}

confirm.info = (message, title = '提示') => {
    return confirm({ message, title, icon: 'ℹ️' })
}

export default confirm
