(function(){"use strict";var l=`import contextlib
import io
import json
import time
import traceback

USER_FILE = "solution.py"
TEST_FILE = "<test>"


def _check(actual, expected, label=""):
    if actual != expected:
        prefix = f"{label}：" if label else ""
        raise AssertionError(f"{prefix}期望 {expected!r}，实际 {actual!r}")


def _check_approx(actual, expected, tolerance=1e-9, label=""):
    if abs(actual - expected) > tolerance:
        prefix = f"{label}：" if label else ""
        raise AssertionError(f"{prefix}期望 {expected!r}，实际 {actual!r}")


def _bench(func, max_ms, label=""):
    started = time.perf_counter()
    value = func()
    elapsed = (time.perf_counter() - started) * 1000
    if elapsed > max_ms:
        prefix = f"{label}：" if label else ""
        raise AssertionError(
            f"{prefix}运行 {elapsed:.0f} ms，超过 {max_ms:.0f} ms 的耗时预算"
        )
    return value


def _find_line(exc, filename):
    line = None
    tb = exc.__traceback__
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == filename:
            line = tb.tb_lineno
        tb = tb.tb_next
    if line is None and isinstance(exc, SyntaxError):
        line = exc.lineno
    return line


def _error_info(exc, stage):
    try:
        message = str(exc)
    except BaseException:
        message = "<无法读取错误信息>"
    if isinstance(exc, SyntaxError) and getattr(exc, "lineno", None):
        message = f"{exc.msg}（第 {exc.lineno} 行）"
    filename = TEST_FILE if stage == "test" else USER_FILE
    return {
        "type": type(exc).__name__,
        "message": message,
        "line": _find_line(exc, filename),
        "stage": stage,
    }


def evaluate(user_code, tests_json, setup_code="", complexity_json="[]"):
    tests = json.loads(tests_json) if tests_json else []
    complexity_checks = json.loads(complexity_json) if complexity_json else []
    result = {
        "ok": False,
        "stdout": "",
        "error": None,
        "tests": [],
        "complexity": [],
        "complexityOk": True,
        "durationMs": 0,
    }
    out = io.StringIO()
    scope = {
        "__name__": "__main__",
        "__builtins__": __builtins__,
        "_check": _check,
        "_check_approx": _check_approx,
        "_bench": _bench,
    }
    started = time.perf_counter()

    try:
        with contextlib.redirect_stdout(out):
            exec(compile(user_code, USER_FILE, "exec"), scope)
    except BaseException as exc:
        result["error"] = _error_info(exc, "user")
        result["stdout"] = out.getvalue()
        result["durationMs"] = round((time.perf_counter() - started) * 1000, 1)
        return json.dumps(result, ensure_ascii=False)

    if setup_code:
        try:
            with contextlib.redirect_stdout(out):
                exec(compile(setup_code, USER_FILE, "exec"), scope)
        except BaseException as exc:
            result["error"] = _error_info(exc, "setup")
            result["stdout"] = out.getvalue()
            result["durationMs"] = round((time.perf_counter() - started) * 1000, 1)
            return json.dumps(result, ensure_ascii=False)

    all_passed = True
    for test in tests:
        test_started = time.perf_counter()
        try:
            with contextlib.redirect_stdout(out):
                exec(compile(test["code"], TEST_FILE, "exec"), scope)
            result["tests"].append(
                {
                    "name": test["name"],
                    "passed": True,
                    "durationMs": round((time.perf_counter() - test_started) * 1000, 1),
                }
            )
        except BaseException as exc:
            all_passed = False
            info = _error_info(exc, "test")
            message = info["message"] or info["type"]
            if isinstance(exc, AssertionError) and not message:
                message = "断言失败"
            result["tests"].append(
                {
                    "name": test["name"],
                    "passed": False,
                    "message": message,
                    "durationMs": round((time.perf_counter() - test_started) * 1000, 1),
                }
            )

    result["ok"] = all_passed

    complexity_ok = True
    for check in complexity_checks:
        check_started = time.perf_counter()
        budget = max(1.0, float(check.get("maxMs", 1000)))
        scope["MAX_MS"] = budget
        try:
            with contextlib.redirect_stdout(out):
                exec(compile(check["code"], "<complexity>", "exec"), scope)
            elapsed = round((time.perf_counter() - check_started) * 1000, 1)
            # 测试代码通常已经用 _bench 检查了函数本身的耗时；
            # 这里再给整个检查（含数据构造）一个宽松上限，避免明显卡死的实现。
            overall_limit = budget * 4 + 1500
            if elapsed > overall_limit:
                complexity_ok = False
                result["complexity"].append(
                    {
                        "name": check["name"],
                        "passed": False,
                        "message": f"整项检查用时 {elapsed:.0f} ms，超过 {overall_limit:.0f} ms 上限",
                        "durationMs": elapsed,
                        "budgetMs": budget,
                    }
                )
            else:
                result["complexity"].append(
                    {
                        "name": check["name"],
                        "passed": True,
                        "durationMs": elapsed,
                        "budgetMs": budget,
                    }
                )
        except BaseException as exc:
            complexity_ok = False
            info = _error_info(exc, "test")
            message = info["message"] or info["type"]
            result["complexity"].append(
                {
                    "name": check["name"],
                    "passed": False,
                    "message": message,
                    "durationMs": round((time.perf_counter() - check_started) * 1000, 1),
                    "budgetMs": budget,
                }
            )

    result["complexityOk"] = complexity_ok
    result["stdout"] = out.getvalue()
    result["durationMs"] = round((time.perf_counter() - started) * 1000, 1)
    return json.dumps(result, ensure_ascii=False)
`;const a="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";let o=null;function c(){return o||(o=(async()=>{const s=await(await import(`${a}pyodide.mjs`)).loadPyodide({indexURL:a});return s.runPython(l),s})()),o}const t=self;c().then(()=>{t.postMessage({type:"ready"})}).catch(n=>{t.postMessage({type:"init-error",message:n instanceof Error?n.message:String(n)})}),t.onmessage=async n=>{const e=n.data;if(!e||e.type!=="run")return;const s=performance.now();try{const i=(await c()).globals.get("evaluate"),p=i(e.code,JSON.stringify(e.tests??[]),e.setup??"",JSON.stringify(e.complexity??[]));i.destroy();const u=JSON.parse(String(p));t.postMessage({type:"result",id:e.id,result:{...u,wallMs:Math.round(performance.now()-s)}})}catch(r){t.postMessage({type:"worker-error",id:e.id,message:r instanceof Error?r.message:String(r)})}}})();
