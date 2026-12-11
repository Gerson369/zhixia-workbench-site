export const appRelease = {
  "status": "released",
  "from": {
    "version": "1.1.7",
    "bytes": 5173808,
    "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
  },
  "to": {
    "version": "1.1.8",
    "bytes": 5175280,
    "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
  },
  "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
  "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3",
  "channel": "preview",
  "notes": {
    "1.0.80": [
      "新增网页设备自检，可读取芯片、闪存、电量、空闲内存和 Wi-Fi 信号。",
      "新增 TF 卡检测和目录浏览。网页读取卡内文件需在机身授权。",
      "USB 配网支持离线搜网和换网。MCP 连接器可测试、写入、删除并回读。",
      "撤销网页配置授权后停止写入。停用配置自动备份到 TF 卡，保留卡上原有文件。",
      "本版是公开测试版，网页刷写、回退及新功能仍待真机验收。"
    ],
    "1.0.76": [
      "网页通过 USB 读取机身已保存的 MCP 和企业微信连接器、运行方式与当前 Wi-Fi。",
      "机器人已联网时可从网页发起附近 Wi-Fi 搜索。实际搜索曾返回空列表，完整配网在后续版本处理。"
    ],
    "1.0.75": [
      "支持通过 USB 在网页查看实时屏幕。首次授权后，受支持的机身可重新接入镜像。",
      "镜像和蓝牙改用绿灰开关。离开镜像设置页或关闭网页后，机身镜像开关保持原状态。"
    ],
    "1.1.0": [
      "屏幕镜像中的「允许网页配置」改为紧凑开关，连接期间可随时关闭。",
      "区分官网 USB 配置和「电脑网关 / MCP」入口。",
      "支持在官网设置企业微信智能机器人长连接，并绑定机器人收到消息的会话。",
      "本版已通过固件文件校验，实际写入、重启和企微收信仍待真机验收。"
    ],
    "1.1.1": [
      "统一屏幕镜像和网页配置开关的大小与字号。点开关或文字都可以切换网页授权。",
      "授权保留到断开本次 USB 连接，可在机身手动关闭。",
      "官网保留 1.0.75、1.0.76、1.0.80 和 1.1.0，可与 1.1.1 直接切换。"
    ],
    "1.1.2": [
      "点「允许网页配置」的文字或胶囊都能操作。等待电脑连接时会提示如何连接，再回机身授权。",
      "网页配置授权仍需在机身确认，手动关闭或断开 USB 后撤销。",
      "保留 1.1.1、1.1.0、1.0.80、1.0.76 和 1.0.75 的直接切换。"
    ],
    "1.1.3": [
      "在官网点「连接并配置机器人」后，可直接在本次 USB 连接中配置 Wi-Fi 和连接器。",
      "自动重连先恢复画面和设备信息，需要时点「开始配置」。断开 USB 后撤销配置权限。",
      "按已保存的连接器查看实际工具目录，读取机身设置用量和运行内存。",
      "官网新增小智六位验证码激活指引，继续保留固件回退。"
    ],
    "1.1.4": [
      "恢复对话活动时退出省电状态并重置关机计时，让新一轮空闲重新计时。",
      "设备与容量新增电源芯片的上电和关机记录，用于区分异常断电与普通重启。对话中黑屏仍待真机复现。"
    ],
    "1.1.5": [
      "修复 USB 状态响应可能只发送一部分，降低网页配置等待与重试。",
      "已通过构建和镜像校验；真机响应、稳定性与性能数据待验证。"
    ],
    "1.1.6": [
      "企微来信朗读开关支持网页设置，新绑定默认开启",
      "企微会话显示发信人 ID，连接状态可查看进度",
      "支持工作台逐项确认企微、MCP 与 Wi-Fi 待写入配置"
    ],
    "1.1.7": [
      "企业微信已绑定会话改名并回读确认",
      "网页待写入清单支持逐项修改企微名称与来信朗读",
      "稳定性回归仍需真机连续朗读、供电和重启原因验证"
    ],
    "1.1.8": [
      "机身 Wi-Fi 输入改为九键。先点字母组，再点具体字母。",
      "支持切换大小写、数字、符号，也可输入空格和退格。首次配网和手动更换 Wi-Fi 使用同一套键盘。",
      "已通过构建和固件镜像校验，实际触控和联网仍待真机验收。"
    ]
  },
  "history": [
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "to": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.1.6",
        "bytes": 5173696,
        "sha256": "f59f7ab6e1808676ee4f00437497ab70938b31e2b04f0104488991be6f36ba1b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.1.7",
        "bytes": 5173808,
        "sha256": "177aff90e13728eee069f5362d73e41391f72d541df56934b2edeb9a8df31ae7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.1.5",
        "bytes": 5173552,
        "sha256": "557f58e4761df195f0c5880d2bf2fdd7ba76cc754240fb551e667ceb9b58067a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.1.4",
        "bytes": 5173488,
        "sha256": "f15a54b5400d9e94d61455da4149d729012749a900613776f905fd7634420799"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.1.3",
        "bytes": 5173360,
        "sha256": "9f001808852cc8f344716e5c3131b5d335f7bae04993c63d60e5520610cdeced"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.1.2",
        "bytes": 5170560,
        "sha256": "fce21afb132428c5ea176b3092befafdfc1c906e7fbe04e64ab32339e069225a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.1.1",
        "bytes": 5170496,
        "sha256": "41382fd3ed41b3b2dec4f5ea539b71e54db0f4228497250f8900ed18569f4417"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.1.0",
        "bytes": 5170416,
        "sha256": "4130ea434dcdce780b91152c5944fd18077a7c8be6ed43290668e715ba0af50b"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.0.80",
        "bytes": 5160032,
        "sha256": "c3b575c33b1867f970381b51fedb38a739cb70e9d975c539e380ff45c1ac6ad9"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.0.76",
        "bytes": 5157328,
        "sha256": "93a7aea3d38825cdb43a2631d67abd6712e995b829806686ec25bca4f7e93f7a"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    },
    {
      "status": "released",
      "from": {
        "version": "1.1.8",
        "bytes": 5175280,
        "sha256": "2932614ee315b4e69c57eb1d94cd97978b42c3378c8a84bf8ca8fd374f088368"
      },
      "to": {
        "version": "1.0.75",
        "bytes": 5175232,
        "sha256": "89726567240b913d5cd63e95914810c1d33a2509a70e4d7d5396c2fa482c27c7"
      },
      "partitionSha256": "59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142",
      "bootSelectionSha256": "8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3"
    }
  ]
};
