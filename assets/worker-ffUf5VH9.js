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


def evaluate(user_code, tests_json, setup_code=""):
    tests = json.loads(tests_json) if tests_json else []
    result = {
        "ok": False,
        "stdout": "",
        "error": None,
        "tests": [],
        "durationMs": 0,
    }
    out = io.StringIO()
    scope = {
        "__name__": "__main__",
        "__builtins__": __builtins__,
        "_check": _check,
        "_check_approx": _check_approx,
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
    result["stdout"] = out.getvalue()
    result["durationMs"] = round((time.perf_counter() - started) * 1000, 1)
    return json.dumps(result, ensure_ascii=False)
`;const a="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";let o=null;function i(){return o||(o=(async()=>{const s=await(await import(`${a}pyodide.mjs`)).loadPyodide({indexURL:a});return s.runPython(l),s})()),o}const t=self;i().then(()=>{t.postMessage({type:"ready"})}).catch(n=>{t.postMessage({type:"init-error",message:n instanceof Error?n.message:String(n)})}),t.onmessage=async n=>{const e=n.data;if(!e||e.type!=="run")return;const s=performance.now();try{const c=(await i()).globals.get("evaluate"),u=c(e.code,JSON.stringify(e.tests??[]),e.setup??"");c.destroy();const d=JSON.parse(String(u));t.postMessage({type:"result",id:e.id,result:{...d,wallMs:Math.round(performance.now()-s)}})}catch(r){t.postMessage({type:"worker-error",id:e.id,message:r instanceof Error?r.message:String(r)})}}})();
