import fs from 'node:fs'
import path from 'node:path'

const SRC_DIR = process.env.AI_INFRA_DIR || 'E:/AIEasyArt/AI-Infra/02-讲义'
const OUT_DIR = path.resolve('content/posts/zh-CN')

const SLUGS = {
  '01': 'linear-algebra-matrix-analysis',
  '02': 'probability-statistics-information-theory',
  '03': 'optimization-theory',
  '04': 'numerical-computing-floating-point-mixed-precision',
  '05': 'operating-system-principles',
  '06': 'linux-kernel-mechanisms-observability',
  '07': 'computer-architecture',
  '08': 'c-language-memory-model-undefined-behavior',
  '09': 'modern-cpp-raii-concurrency',
  '10': 'compilation-linking-program-build',
  '11': 'python-engineering',
  '12': 'parallel-computing-cuda-programming-model',
  '13': 'gpu-architecture-generational-evolution',
  '14': 'gpu-performance-modeling-roofline',
  '15': 'computation-graphs-automatic-differentiation',
  '16': 'operators-scheduling-graph-compilation',
  '17': 'framework-memory-management-gpu-memory',
  '18': 'deep-learning-framework-architecture-source-reading',
  '19': 'storage-parallel-file-systems-object-storage',
  '20': 'data-loading-data-pipeline',
  '21': 'network-hardware-rdma-topology',
  '22': 'collective-communication-nccl',
  '23': 'cluster-scheduling-resource-management',
  '24': 'distributed-training-parallelism-strategies',
  '25': 'zero-training-memory-optimization',
  '26': 'checkpoint-fault-tolerance-elastic-training',
  '27': 'training-system-integration-engineering',
  '28': 'transformer-inference-kv-cache',
  '29': 'request-scheduling-continuous-batching-paged-attention',
  '30': 'quantized-inference',
  '31': 'speculative-decoding-acceleration',
  '32': 'inference-compilation-optimization-engines',
  '33': 'performance-profiling-tools-methodology',
  '34': 'observability-stability-failure-modes',
  '35': 'capacity-planning-engineering-economics',
}

const STAGE_LABELS = {
  '一 数学与数值基础': '数学与数值基础',
  '二 计算机系统与编程基础': '计算机系统',
  '三 GPU 与并行计算': 'GPU 与并行计算',
  '四 深度学习框架内部': '深度学习框架',
  '五 基础设施底座': '基础设施底座',
  '六 训练基础设施': '训练基础设施',
  '七 推理基础设施': '推理基础设施',
  '八 性能、可观测性与工程经济性': '性能与可观测性',
}

const MODULES = {
  '01': '数学基础',
  '02': '数学基础',
  '03': '数学基础',
  '04': '数值基础',
  '05': '操作系统',
  '06': '操作系统',
  '07': '体系结构',
  '08': 'C 语言与内存',
  '09': 'C++ 与资源管理',
  '10': '编译与构建',
  '11': 'Python 与框架接口',
  '12': 'CUDA 编程模型',
  '13': 'GPU 体系结构',
  '14': '性能建模',
  '15': '自动微分',
  '16': '图编译与算子',
  '17': '显存管理',
  '18': '框架架构',
  '19': '存储',
  '20': '数据管道',
  '21': '网络',
  '22': '集合通信',
  '23': '集群调度',
  '24': '并行策略',
  '25': '显存分片',
  '26': '容错与恢复',
  '27': '训练系统工程',
  '28': '推理原理',
  '29': '推理调度与缓存管理',
  '30': '量化',
  '31': '解码加速',
  '32': '推理引擎',
  '33': '性能剖析',
  '34': '稳定性工程',
  '35': '容量与成本',
}

// 每篇讲义的核心内容取自路线图，用来生成卡片摘要与系列标签。
const HIGHLIGHTS = {
  '01': '向量空间、矩阵分解、低秩近似与张量契约',
  '02': '概率分布、参数估计、熵与散度、困惑度',
  '03': '凸性、梯度法、对偶、KKT 与约束优化',
  '04': 'IEEE754、误差分析、混合精度与数值稳定性',
  '05': '进程与线程、调度、虚拟内存、文件系统、I/O 与中断',
  '06': 'cgroup、namespace、内核观测点、perf 与 eBPF 方法论',
  '07': 'CPU 微架构、缓存层级、NUMA、PCIe 与内存带宽',
  '08': '指针、对象模型、对齐、未定义行为与内存布局',
  '09': 'RAII、移动语义、模板、STL、并发与内存序',
  '10': '编译流程、符号解析、重定位、ABI 与构建系统',
  '11': '对象模型、GIL、异步、C 扩展与源码阅读方法',
  '12': '线程层次、SIMT、存储层级、占用率、PTX 与 SASS',
  '13': 'SM 结构、Tensor Core、显存、互联与代际参数对比',
  '14': 'Roofline 推导、算术强度、带宽与算力上界、模型适用条件',
  '15': '计算图构建、反向模式推导、梯度累加与检查点',
  '16': '算子注册、分发机制、融合、图重写与编译后端',
  '17': '显存组成、分配器、碎片、激活重算与显存核算',
  '18': '分层架构、张量实现、执行器与源码阅读路径',
  '19': '存储层级、POSIX、Lustre、对象存储与带宽模型',
  '20': '数据集组织、读取放大、预取与 CPU-GPU 重叠',
  '21': '以太网与 IB、RDMA、RoCEv2、NVLink 与拓扑结构',
  '22': '集合原语、ring 与 tree 算法、通信量、NCCL 调优',
  '23': 'K8s 调度、Slurm、GPU 设备插件、拓扑感知与配额',
  '24': 'DP、TP、PP、SP、EP、组合策略、通信量与气泡',
  '25': 'ZeRO 三阶段、FSDP、offload、显存与通信权衡',
  '26': 'checkpoint 策略、保存格式、恢复与弹性调度',
  '27': 'Megatron、DeepSpeed、FSDP 配置、日志与故障排查',
  '28': '推理两阶段、注意力计算量、KV cache 显存与带宽',
  '29': '批处理演进、分页 KV、调度指标与前缀复用',
  '30': '量化映射、误差、GPTQ、AWQ、SmoothQuant 与 kernel',
  '31': '投机采样、接受率、树形验证与加速比计算',
  '32': '图优化、融合、CUDA Graph 与 vLLM、SGLang、TensorRT-LLM',
  '33': 'perf、nsys、ncu、采样与计数、瓶颈定位流程',
  '34': '指标体系、日志与追踪、故障模式、灰度与回滚',
  '35': '成本模型、容量水位、扩缩容、训练与推理 TCO',
}

const FIXES = [
  ['06', 420, (l) => l.replace('`T_{\\text{ns}}+T_{\\text{mount}}=0.52$', '$T_{\\text{ns}}+T_{\\text{mount}}=0.52$')],
  ['06', 436, (l) => l.replace('`T_{\\text{exec}}+T_{\\text{runtime}}$', '$T_{\\text{exec}}+T_{\\text{runtime}}$')],
  ['08', 1408, (l) => l.replace('$-1` 与 `errno`', '$-1$ 与 `errno`')],
  ['08', 1488, (l) => l.replace('$4$ KiB$ 页', '$4$ KiB 页')],
  [
    '09',
    420,
    (l) =>
      l.replace(
        '`sizeof(Derived)=16+8$（`int b`）$+4$（填充）$=32$ 字节',
        '$\\text{sizeof}(\\text{Derived})=16+8$（`int b`）$+4$（填充）$=32$ 字节',
      ),
  ],
  ['24', 832, (l) => l.replace('$\\mu$s$，比值 9.1。', '$\\mu$s，比值 9.1。')],
  ['24', 846, (l) => l.replace('$\\mu$s$；跨节点', '$\\mu$s；跨节点')],
  ['24', 865, (l) => l.replace('$\\mu$s$，加 28', '$\\mu$s，加 28')],
  ['25', 971, (l) => l.replaceAll('$\\mu$s$', '$\\mu$s')],
  ['28', 1073, (l) => l.replace('$1/0.00656=152.4。', '$1/0.00656=152.4$。')],
  ['30', 1101, (l) => l.replace('2.58×10^{7}', '$2.58\\times10^{7}$')],
  ['30', 1316, (l) => l.replace('容量 5.539×10^{10}/1.657×2 的占用率', '容量 $5.539\\times10^{10}/1.657\\times2$ 的占用率')],
  ['30', 1369, (l) => l.replace('W4 $147.6/3.88=38.0；', 'W4 $147.6/3.88=38.0$；')],
  ['32', 867, (l) => l.replace('12{,}331', '12,331')],
  ['32', 868, (l) => l.replace('12{,}774', '12,774')],
  ['32', 1050, (l) => l.replace('12{,}075', '12,075')],
  ['04', 1387, (l) => l.replace('$\\kappa(A)=\\|A\\|\\,\\|A^{-1}\\|$', '$\\kappa(A)=\\lVert A\\rVert\\,\\lVert A^{-1}\\rVert$')],
  ['04', 1391, (l) => l.replace('$(|x|+|y|)/|x-y|$', '$(\\lvert x\\rvert+\\lvert y\\rvert)/\\lvert x-y\\rvert$')],
  [
    '04',
    1392,
    (l) =>
      l
        .replace('$(n-1)u\\sum|x_i|$', '$(n-1)u\\sum\\lvert x_i\\rvert$')
        .replace('$\\lceil\\log_2 n\\rceil u\\sum|x_i|$', '$\\lceil\\log_2 n\\rceil u\\sum\\lvert x_i\\rvert$'),
  ],
  ['03', 1478, (l) => l.replace('$f(y)\\ge f(x)+\\nabla f(x)^{\\mathsf T}(y-x)+\\frac{\\mu}{2}\\|y-x\\|^2$', '$f(y)\\ge f(x)+\\nabla f(x)^{\\mathsf T}(y-x)+\\frac{\\mu}{2}\\lVert y-x\\rVert^2$')],
  ['03', 1503, (l) => l.replace('$\\arg\\min_x\\frac12\\|x-v\\|^2+\\alpha h(x)$', '$\\arg\\min_x\\frac12\\lVert x-v\\rVert^2+\\alpha h(x)$')],
  ['04', 1207, (l) => l.replace('\\ceil', '\\rceil')],
  ['07', 69, (l) => l.replace(/\\\//g, '/')],
  ['08', 1065, (l) => l.replace(/\\hb(?![A-Za-z])/g, () => '\\mathrel{\\mathsf{hb}}')],
  ['08', 1110, (l) => l.replace(/\\hb(?![A-Za-z])/g, () => '\\mathrel{\\mathsf{hb}}')],
  ['11', 704, (l) => l.replace('\\text{__getattr__}', '\\text{\\_\\_getattr\\_\\_}')],
  ['20', 399, (l) => l.replace('L_{\\max}}=2048', 'L_{\\max}=2048')],
  ['08', 1469, (l) => l.split('\\text{µs}').join('\\mu\\text{s}')],
  ['08', 1556, (l) => l.split('\\text{µs}').join('\\mu\\text{s}')],
  ['08', 1592, (l) => l.split('\\text{µs}').join('\\mu\\text{s}')],
  ['14', 655, (l) => l.split('\\text{ µs}').join('\\ \\mu\\text{s}')],
]

const CURRENCY_FIXES = [
  ['27', 1323, '$764{,}426\\times2=\\$1{,}529{,}000$', '$764{,}426\\times2=1{,}529{,}000$ 美元'],
  ['27', 1338, '$764{,}426\\times2=\\$1{,}528{,}852$', '$764{,}426\\times2=1{,}528{,}852$ 美元'],
  ['27', 1340, '$2.94\\times20\\times3=\\$176$', '$2.94\\times20\\times3=176$ 美元'],
  ['27', 1341, '$\\$1{,}367{,}612$', '1,367,612 美元'],
  ['27', 1341, '$\\$161{,}240$', '161,240 美元'],
  ['27', 1343, '$683{,}806\\times2=\\$1{,}367{,}612$', '$683{,}806\\times2=1{,}367{,}612$ 美元'],
  ['27', 1357, '$\\$270{,}000$', '270,000 美元'],
  ['27', 1358, '$2\\times20\\times6=\\$240$', '$2\\times20\\times6=240$ 美元'],
  ['27', 1323, '$=\\$176$', '$=176$ 美元'],
]

const INLINE_PAREN_FIXES = {
  '07': { 226: [['\\(4096\\)', '$4096$']] },
  '08': { 1578: [['\\(1\\)', '$1$']] },
  '31': {
    178: [['\\(4.59/2.99=1.536\\)', '$4.59/2.99=1.536$']],
    181: [['\\(4.59/3.50=1.311\\)', '$4.59/3.50=1.311$']],
    815: [['\\(4.59/2.7731=1.655\\)', '$4.59/2.7731=1.655$']],
    817: [['\\(0.888\\)', '$0.888$']],
    940: [
      ['\\(1\\times5=5\\)', '$1\\times5=5$'],
      ['\\(8\\times5=40\\)', '$8\\times5=40$'],
      ['\\(29\\times5=145\\)', '$29\\times5=145$'],
    ],
    1004: [['\\(29\\times839\\text{ KB}=24.3\\)', '$29\\times839\\text{ KB}=24.3$']],
  },
}

const wrapPidPaths = (line) =>
  line.replace(/(?<!`)\/proc\/(<pid>)\/(stat|stack)(?!`)/g, (_m, _pid, leaf) => `\`/proc/<pid>/${leaf}\``)

const fixLine = (id, lineNo, line) => {
  let out = line
  for (const [fid, n, fn] of FIXES) if (fid === id && n === lineNo) out = fn(out)
  for (const [fid, n, from, to] of CURRENCY_FIXES) if (fid === id && n === lineNo) out = out.split(from).join(to)
  const parens = INLINE_PAREN_FIXES[id]?.[lineNo]
  if (parens) for (const [from, to] of parens) out = out.split(from).join(to)
  if (id === '05' && (lineNo === 189 || lineNo === 194)) out = wrapPidPaths(out)
  if (id === '35' && lineNo === 313) out = out.replace(/^\s*<!--PART2-->\s*$/, '').trimEnd()
  return out
}

// remark-math 只在 $$ 独占行时识别显示公式；单行 $$...$$ 会被判为行内公式。
const normalizeDisplayMath = (lines) => {
  const out = []
  let inCode = false
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (/^\s*(```|~~~)/.test(line)) {
      inCode = !inCode
      out.push(line)
      continue
    }
    if (inCode) {
      out.push(line)
      continue
    }

    const trimmed = line.trim()
    const leading = line.match(/^\s*/)[0]
    if (
      trimmed.length > 4 &&
      trimmed.startsWith('$$') &&
      trimmed.endsWith('$$') &&
      trimmed.indexOf('$$', 2) === trimmed.length - 2
    ) {
      const expr = trimmed.slice(2, -2)
      const prev = i > 0 ? lines[i - 1] : ''
      const marker = prev.match(/^(\s*)(\d+\.|[-*+])\s+/)
      if (marker) {
        const indent = ' '.repeat(marker[1].length + marker[2].length + 1)
        out.push('', `${indent}$$`, `${indent}${expr}`, `${indent}$$`)
        let j = i + 1
        const continuation = []
        while (j < lines.length) {
          const next = lines[j]
          if (
            next.trim() === '' ||
            /^(\s*)(\d+\.|[-*+])\s+/.test(next) ||
            /^\s*#{1,6}\s/.test(next) ||
            /^\s*(```|~~~)/.test(next)
          ) {
            break
          }
          continuation.push(next)
          j++
        }
        out.push('')
        for (const c of continuation) out.push(indent + c.trimStart())
        if (continuation.length) out.push('')
        i = j - 1
        continue
      }
      out.push(`${leading}$$`, `${leading}${expr}`, `${leading}$$`)
      continue
    }

    if (trimmed.startsWith('$$') && trimmed.length > 2) {
      out.push(`${leading}$$`)
      const rest = trimmed.slice(2).trim()
      if (rest) out.push(`${leading}${rest}`)
      let j = i + 1
      let closed = false
      for (; j < lines.length; j++) {
        const current = lines[j]
        if (current.trimEnd().endsWith('$$')) {
          const before = current.trimEnd().slice(0, -2)
          if (before.trim() !== '') out.push(before)
          out.push(`${leading}$$`)
          closed = true
          break
        }
        out.push(current)
      }
      if (!closed) throw new Error(`unclosed display math at line ${i + 1}`)
      i = j
      continue
    }

    out.push(line)
  }
  return out
}

const dateFor = (index) => {
  const d = new Date(Date.UTC(2026, 10, 16) + index * 86400000)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
}

const run = () => {
  const files = fs
    .readdirSync(SRC_DIR)
    .filter((f) => /^\d{2}-.+\.md$/.test(f))
    .sort()

  if (files.length !== 35) throw new Error(`expected 35 lecture files, found ${files.length}`)

  fs.mkdirSync(OUT_DIR, { recursive: true })
  const report = []

  files.forEach((file, index) => {
    const id = file.slice(0, 2)
    const slug = SLUGS[id]
    const highlight = HIGHLIGHTS[id]
    if (!slug || !highlight) throw new Error(`missing metadata mapping for ${id}`)

    const raw = fs.readFileSync(path.join(SRC_DIR, file), 'utf8')
    const lines = raw.split(/\r?\n/)
    const h1Index = lines.findIndex((l) => /^#\s+/.test(l))
    if (h1Index < 0) throw new Error(`missing h1: ${file}`)

    const title = lines[h1Index].replace(/^#\s+/, '').trim().replace(/^\d{2}\s+/, '')
    const stage = (raw.match(/^\|\s*所属阶段\s*\|\s*([^|\n]+?)\s*\|/m) || [])[1]?.trim()
    if (!stage) throw new Error(`missing stage for ${file}`)
    const moduleName = (raw.match(/^\|\s*所属模块\s*\|\s*([^|\n]+?)\s*\|/m) || [])[1]?.trim() || MODULES[id]
    const intensity = (raw.match(/^\|\s*学习强度\s*\|\s*([^|\n]+?)\s*\|/m) || [])[1]?.trim()
    const prerequisites = (raw.match(/^\|\s*前置文档\s*\|\s*([^|\n]+?)\s*\|/m) || [])[1]?.trim()

    const rawBodyLines = []
    for (let i = 0; i < lines.length; i++) {
      if (i === h1Index) continue
      rawBodyLines.push(fixLine(id, i + 1, lines[i]))
    }
    while (rawBodyLines.length && rawBodyLines[0].trim() === '') rawBodyLines.shift()
    const bodyLines = normalizeDisplayMath(rawBodyLines)

    const numberRow = bodyLines.findIndex((l) => /^\|\s*文档编号\s*\|/.test(l))
    if (numberRow >= 0 && !/^\|\s*文档标题\s*\|/.test(bodyLines[numberRow + 1] ?? '')) {
      bodyLines.splice(numberRow + 1, 0, `| 文档标题 | ${title} |`)
    }
    const stageRow = bodyLines.findIndex((l) => /^\|\s*所属阶段\s*\|/.test(l))
    if (stageRow >= 0 && !/^\|\s*所属模块\s*\|/.test(bodyLines[stageRow + 1] ?? '')) {
      bodyLines.splice(stageRow + 1, 0, `| 所属模块 | ${moduleName} |`)
    }

    const body = bodyLines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd()

    const stageLabel = STAGE_LABELS[stage] || stage
    const tags = ['AI Infra', 'AI Infra 系列', stageLabel, moduleName]
    const summary = `${String(index + 1).padStart(2, '0')}｜${stageLabel}｜${highlight}`
    const date = dateFor(index)

    const frontmatter = [
      '---',
      `title: ${JSON.stringify(title)}`,
      `date: ${JSON.stringify(date)}`,
      `summary: ${JSON.stringify(summary)}`,
      `tags: ${JSON.stringify(tags)}`,
      'locale: "zh-CN"',
      '---',
      '',
    ].join('\n')

    const outPath = path.join(OUT_DIR, `${slug}.mdx`)
    fs.writeFileSync(outPath, frontmatter + body + '\n', 'utf8')
    report.push({ id, slug, date, title, stage, module: moduleName, intensity, prerequisites, tags, outPath })
  })

  fs.writeFileSync('.import-ai-infra-report.json', JSON.stringify(report, null, 2), 'utf8')
  console.log(report.map((r) => `${r.id} ${r.date} ${r.slug} | ${r.title} | ${r.tags.join(',')}`).join('\n'))
}

run()
