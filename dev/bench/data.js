window.BENCHMARK_DATA = {
  "lastUpdate": 1798854407467,
  "repoUrl": "https://github.com/schungx/rhai",
  "entries": {
    "Rust Benchmark": [
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "de6c9a8a23b7482845aa1e48e397f924eff588ac",
          "message": "Fix VM bug in call!(fnptr, args...) syntax.",
          "timestamp": "2026-09-20T09:54:54+08:00",
          "tree_id": "915d803f8ed2df1fe6abec79a696753bf80820d7",
          "url": "https://github.com/schungx/rhai/commit/de6c9a8a23b7482845aa1e48e397f924eff588ac"
        },
        "date": 1789872859891,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 360943.21,
            "range": "± 4280.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 37.97,
            "range": "± 0.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 101.66,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 570.38,
            "range": "± 15.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1008.42,
            "range": "± 15.30",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1025.76,
            "range": "± 8.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5590701.3,
            "range": "± 47212.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 375.03,
            "range": "± 4.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 415.17,
            "range": "± 9.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10299.23,
            "range": "± 226.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8883.77,
            "range": "± 136.00",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10659.66,
            "range": "± 146.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 128.86,
            "range": "± 1.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 193.48,
            "range": "± 2.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.08,
            "range": "± 2.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 78.03,
            "range": "± 2.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 78.15,
            "range": "± 1.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 972558.4,
            "range": "± 14851.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1887639.4,
            "range": "± 22940.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1554514.4,
            "range": "± 26317.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10478.22,
            "range": "± 87.70",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4563.75,
            "range": "± 79.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1251.39,
            "range": "± 21.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1299.69,
            "range": "± 51.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 280.32,
            "range": "± 3.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 383.28,
            "range": "± 6.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 712.5,
            "range": "± 16.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 710.79,
            "range": "± 8.00",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 224.98,
            "range": "± 3.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 300.92,
            "range": "± 6.20",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 175.83,
            "range": "± 2.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 177.36,
            "range": "± 3.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 203.23,
            "range": "± 1.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 332.98,
            "range": "± 6.20",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 356.85,
            "range": "± 11.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 401.32,
            "range": "± 5.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 182945.22,
            "range": "± 7740.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 262785.33,
            "range": "± 7043.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 255033.37,
            "range": "± 4360.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12168346.1,
            "range": "± 64062.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1911.23,
            "range": "± 35.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8374.85,
            "range": "± 128.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3002.95,
            "range": "± 64.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11062.35,
            "range": "± 249.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9996.34,
            "range": "± 196.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22568.69,
            "range": "± 362.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1821.42,
            "range": "± 24.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 291.62,
            "range": "± 6.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 971739.4,
            "range": "± 8804.58",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "1fc8c96a9721db8aa5449b531c9e319806ea7a26",
          "message": "Fix bug in VM and accept call/curry methods anywhere in a chain.",
          "timestamp": "2026-09-20T18:29:23+08:00",
          "tree_id": "a0fc6f7b858a71ccfb15842dbfaf4a13f35753e8",
          "url": "https://github.com/schungx/rhai/commit/1fc8c96a9721db8aa5449b531c9e319806ea7a26"
        },
        "date": 1789900377973,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 361768.38,
            "range": "± 7735.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 38.08,
            "range": "± 0.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 101.79,
            "range": "± 2.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 553.32,
            "range": "± 31.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1022.62,
            "range": "± 19.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1084.9,
            "range": "± 17.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5441146.7,
            "range": "± 232581.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 400.64,
            "range": "± 7.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 437.94,
            "range": "± 70.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10215.45,
            "range": "± 349.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8714.31,
            "range": "± 132.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10590.55,
            "range": "± 152.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 130.76,
            "range": "± 1.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 195.93,
            "range": "± 4.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.77,
            "range": "± 1.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 79.02,
            "range": "± 2.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 78.55,
            "range": "± 1.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 966016.9,
            "range": "± 33497.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1885319.2,
            "range": "± 100155.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1562876.7,
            "range": "± 25652.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10696.62,
            "range": "± 116.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4644.49,
            "range": "± 80.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1255.24,
            "range": "± 30.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1277.88,
            "range": "± 9.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 289.4,
            "range": "± 4.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 331.89,
            "range": "± 15.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 718.96,
            "range": "± 15.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 734.57,
            "range": "± 16.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 221.54,
            "range": "± 5.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 297.91,
            "range": "± 3.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 174.33,
            "range": "± 2.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 173.98,
            "range": "± 2.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 207.8,
            "range": "± 2.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 338.25,
            "range": "± 3.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 367.47,
            "range": "± 10.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 388.31,
            "range": "± 7.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 181293.21,
            "range": "± 136235.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 267568.96,
            "range": "± 1901.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 265968.8,
            "range": "± 2800.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12124476.5,
            "range": "± 92663.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1953.71,
            "range": "± 31.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8331.27,
            "range": "± 163.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3136.51,
            "range": "± 43.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11023.12,
            "range": "± 190.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9892.99,
            "range": "± 123.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22936.61,
            "range": "± 794.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1836.75,
            "range": "± 31.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 319.08,
            "range": "± 4.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 971333.5,
            "range": "± 15865.06",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "ad1d2aef9851c0dcf857a3cafbc798739106a7d7",
          "message": "Fix bug in VM: is_shared",
          "timestamp": "2026-09-20T18:57:52+08:00",
          "tree_id": "eaa0493c30198689babbd1621cd6a0d9b7b4ec70",
          "url": "https://github.com/schungx/rhai/commit/ad1d2aef9851c0dcf857a3cafbc798739106a7d7"
        },
        "date": 1789902101687,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 363815.64,
            "range": "± 13712.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 38.34,
            "range": "± 13.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 102.26,
            "range": "± 2.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 569.28,
            "range": "± 11.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 989.02,
            "range": "± 28.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1038.05,
            "range": "± 35.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5563057.4,
            "range": "± 88540.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 391.29,
            "range": "± 15.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 427.07,
            "range": "± 13.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10346.71,
            "range": "± 391.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8841.86,
            "range": "± 268.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10931.28,
            "range": "± 567.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 130.5,
            "range": "± 2.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 194.43,
            "range": "± 2.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.51,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 79,
            "range": "± 2.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 78.47,
            "range": "± 1.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 961284.1,
            "range": "± 12992.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1873648.6,
            "range": "± 29218.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1544231.5,
            "range": "± 14237.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10938.35,
            "range": "± 118.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4577.42,
            "range": "± 80.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1260.05,
            "range": "± 19.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1301.69,
            "range": "± 24.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 291.81,
            "range": "± 52.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 363.99,
            "range": "± 6.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 711.9,
            "range": "± 29.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 735.59,
            "range": "± 29.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 237.65,
            "range": "± 6.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 300.81,
            "range": "± 5.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 176.68,
            "range": "± 3.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 176.13,
            "range": "± 3.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 205.95,
            "range": "± 6.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 334.1,
            "range": "± 13.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 364.17,
            "range": "± 14.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 370.03,
            "range": "± 10.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 182780.16,
            "range": "± 3018.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 275300.39,
            "range": "± 7762.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 270465.17,
            "range": "± 7014.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12266837.1,
            "range": "± 257082.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1898.78,
            "range": "± 37.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8314.4,
            "range": "± 288.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3103.8,
            "range": "± 81.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11239.82,
            "range": "± 417.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9917.36,
            "range": "± 209.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22784.8,
            "range": "± 420.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1854.09,
            "range": "± 38.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 284.09,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 1007721.1,
            "range": "± 20775.17",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "e92aeef1814ac35be542f713094451408f971565",
          "message": "Fix bug in VM: is_shared",
          "timestamp": "2026-09-20T19:06:48+08:00",
          "tree_id": "c848546d23103f2da2548260c2938023a191fe93",
          "url": "https://github.com/schungx/rhai/commit/e92aeef1814ac35be542f713094451408f971565"
        },
        "date": 1789902629181,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 361866.06,
            "range": "± 6770.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 42.42,
            "range": "± 0.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 108.71,
            "range": "± 1.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 524.83,
            "range": "± 12.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1112.13,
            "range": "± 18.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1145.01,
            "range": "± 28.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5785597.8,
            "range": "± 73461.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 433.19,
            "range": "± 6.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 460.09,
            "range": "± 7.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10425.44,
            "range": "± 135.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 9021.31,
            "range": "± 84.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 11684.86,
            "range": "± 114.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 149.09,
            "range": "± 8.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 216.34,
            "range": "± 8.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 90.73,
            "range": "± 2.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 90.88,
            "range": "± 1.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 91.1,
            "range": "± 2.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1160409.05,
            "range": "± 24649.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 2113779.7,
            "range": "± 75229.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1728331.6,
            "range": "± 22689.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 12835.49,
            "range": "± 144.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 5337.3,
            "range": "± 63.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1296.02,
            "range": "± 10.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1347.86,
            "range": "± 21.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 335.91,
            "range": "± 5.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 374.72,
            "range": "± 1.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 793.77,
            "range": "± 14.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 779.16,
            "range": "± 14.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 248.1,
            "range": "± 4.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 330.82,
            "range": "± 36.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 197.36,
            "range": "± 6.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 192.41,
            "range": "± 7.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 222.47,
            "range": "± 3.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 308.96,
            "range": "± 4.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 368.15,
            "range": "± 9.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 379.22,
            "range": "± 8.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 211012.23,
            "range": "± 2376.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 329441.55,
            "range": "± 6202.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 324626.2,
            "range": "± 9477.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 13699926.2,
            "range": "± 61223.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1960.36,
            "range": "± 24.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8626.06,
            "range": "± 114.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3036.11,
            "range": "± 32.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11133.28,
            "range": "± 143.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 10165.16,
            "range": "± 109.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 21787.03,
            "range": "± 259.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1906.3,
            "range": "± 17.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 315.45,
            "range": "± 5.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 1141546.5,
            "range": "± 10139.36",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "085e2139136c5b71c89dd8cd2325a17b55c5b7d4",
          "message": "Lower NOOP instead of fragment.",
          "timestamp": "2026-09-21T16:26:40+08:00",
          "tree_id": "d86b0c6557d7dabbbe6fa37637ae3b9889ec9233",
          "url": "https://github.com/schungx/rhai/commit/085e2139136c5b71c89dd8cd2325a17b55c5b7d4"
        },
        "date": 1789979441753,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 284386.82,
            "range": "± 3696.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 36.99,
            "range": "± 0.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 94.29,
            "range": "± 3.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 418.52,
            "range": "± 6.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 848.93,
            "range": "± 11.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 870.39,
            "range": "± 13.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4440946.7,
            "range": "± 446048.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 341.57,
            "range": "± 4.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 364.66,
            "range": "± 7.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8071.11,
            "range": "± 66.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7066.28,
            "range": "± 81.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9100.45,
            "range": "± 74.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 115.37,
            "range": "± 2.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 167.3,
            "range": "± 2.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 70.5,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 70.57,
            "range": "± 1.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 70.69,
            "range": "± 1.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 895390.5,
            "range": "± 14166.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1630596.1,
            "range": "± 10900.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1339123.4,
            "range": "± 13537.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9558.74,
            "range": "± 70.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3953.96,
            "range": "± 115.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1031.87,
            "range": "± 19.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1075.45,
            "range": "± 104.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 241.99,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 285.14,
            "range": "± 3.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 594.25,
            "range": "± 7.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 580.27,
            "range": "± 33.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 191.47,
            "range": "± 4.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 251.54,
            "range": "± 3.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 145.68,
            "range": "± 2.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 146.32,
            "range": "± 2.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 169.73,
            "range": "± 1.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 241.84,
            "range": "± 4.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 285.26,
            "range": "± 4.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 279.93,
            "range": "± 6.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 161232.91,
            "range": "± 2083.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 250193.27,
            "range": "± 10073.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 243662.8,
            "range": "± 14143.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10165682.4,
            "range": "± 53209.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1540.87,
            "range": "± 13.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6760.66,
            "range": "± 64.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2375.51,
            "range": "± 27.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8725.12,
            "range": "± 89.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7985.81,
            "range": "± 186.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17280.79,
            "range": "± 153.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1490.08,
            "range": "± 22.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 253.53,
            "range": "± 5.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 857344.9,
            "range": "± 5509.44",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "e211101dc8319f7abe5aefe42a45ce4c81e218cd",
          "message": "Regenerate Golden artifact",
          "timestamp": "2026-09-21T17:16:43+08:00",
          "tree_id": "a3b881dd2ae0a133b0fdd51300aebe0b127f06fd",
          "url": "https://github.com/schungx/rhai/commit/e211101dc8319f7abe5aefe42a45ce4c81e218cd"
        },
        "date": 1789982492176,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 319919.25,
            "range": "± 7193.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 34.52,
            "range": "± 1.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 90.5,
            "range": "± 3.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 441.98,
            "range": "± 12.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 874.1,
            "range": "± 36.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 910.27,
            "range": "± 23.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4490191.55,
            "range": "± 95171.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 352.6,
            "range": "± 11.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 376.76,
            "range": "± 10.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 9021.94,
            "range": "± 252.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7758.16,
            "range": "± 324.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9177.44,
            "range": "± 203.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 123.68,
            "range": "± 3.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 177.65,
            "range": "± 6.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 76.36,
            "range": "± 2.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 76.29,
            "range": "± 2.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 76.26,
            "range": "± 2.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 951169.95,
            "range": "± 33011.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1752575.35,
            "range": "± 47779.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1482009.8,
            "range": "± 43606.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9411.58,
            "range": "± 315.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3731.27,
            "range": "± 77.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1073.95,
            "range": "± 24.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1129.45,
            "range": "± 45.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 238.61,
            "range": "± 5.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 281.45,
            "range": "± 10.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 580.3,
            "range": "± 19.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 581.75,
            "range": "± 22.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 191.98,
            "range": "± 25.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 254.49,
            "range": "± 11.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 146.98,
            "range": "± 9.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 145.62,
            "range": "± 18.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 158.57,
            "range": "± 25.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 253.98,
            "range": "± 39.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 288.42,
            "range": "± 88.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 313.24,
            "range": "± 111.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 150746.16,
            "range": "± 6676.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 217231.08,
            "range": "± 5572.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 209251.69,
            "range": "± 4916.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9966620.05,
            "range": "± 136609.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1701,
            "range": "± 80.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 7341.33,
            "range": "± 238.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2697.47,
            "range": "± 45.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9683.46,
            "range": "± 310.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8836.25,
            "range": "± 347.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 20166.02,
            "range": "± 676.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1625.19,
            "range": "± 60.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 238.87,
            "range": "± 5.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 730342.3,
            "range": "± 26546.42",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "8a0f5ed1bc3ef8d62fc2090cbb567a617ffa3d79",
          "message": "Fix missing verify on switch statement constants.",
          "timestamp": "2026-09-21T17:25:19+08:00",
          "tree_id": "955bbf717e5ab463ea9c92be38ac1981d80bd8e7",
          "url": "https://github.com/schungx/rhai/commit/8a0f5ed1bc3ef8d62fc2090cbb567a617ffa3d79"
        },
        "date": 1789983128617,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 366443.91,
            "range": "± 5943.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 38.08,
            "range": "± 0.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 103.66,
            "range": "± 2.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 548.4,
            "range": "± 8.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1029.07,
            "range": "± 16.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1078.92,
            "range": "± 21.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5417290.2,
            "range": "± 174116.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 428.09,
            "range": "± 7.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 443.57,
            "range": "± 7.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10191.11,
            "range": "± 272.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8579.46,
            "range": "± 119.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10651.54,
            "range": "± 3279.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 129.66,
            "range": "± 1.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 193.08,
            "range": "± 2.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.23,
            "range": "± 1.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 78.02,
            "range": "± 12.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 77.95,
            "range": "± 1.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1246571.95,
            "range": "± 52151.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1934125.1,
            "range": "± 16377.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1572042.2,
            "range": "± 25674.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 11174.07,
            "range": "± 80.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4975.57,
            "range": "± 84.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1266.29,
            "range": "± 16.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1431.92,
            "range": "± 18.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 290.81,
            "range": "± 3.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 376.58,
            "range": "± 2.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 687.48,
            "range": "± 9.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 694.96,
            "range": "± 10.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 214.05,
            "range": "± 3.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 297.15,
            "range": "± 3.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 175.42,
            "range": "± 17.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 175.44,
            "range": "± 3.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 207.28,
            "range": "± 2.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 304.85,
            "range": "± 5.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 379.98,
            "range": "± 11.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 386.05,
            "range": "± 3.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 171281.65,
            "range": "± 4143.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 264373.62,
            "range": "± 2274.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 260324.07,
            "range": "± 20560.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11994553.9,
            "range": "± 79546.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1925.99,
            "range": "± 44.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8394.36,
            "range": "± 148.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2976.63,
            "range": "± 39.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11076.72,
            "range": "± 344.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9942.35,
            "range": "± 250.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 23084.58,
            "range": "± 490.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1896.85,
            "range": "± 25.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 294.55,
            "range": "± 3.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 960578.9,
            "range": "± 20869.56",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "5733a2314d436895de57dd679d1280f51ce577bc",
          "message": "Speed up operator calls by directly calling exec_native_fn_call",
          "timestamp": "2026-09-27T17:02:03+08:00",
          "tree_id": "757c230b1f94ac47838a7416e44fe42628f2a95b",
          "url": "https://github.com/schungx/rhai/commit/5733a2314d436895de57dd679d1280f51ce577bc"
        },
        "date": 1790499928391,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 333465.94,
            "range": "± 3843.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 21.39,
            "range": "± 0.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 62.81,
            "range": "± 1.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 450.32,
            "range": "± 4.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 857.22,
            "range": "± 10.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 875.83,
            "range": "± 12.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4772263.9,
            "range": "± 83387",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 324.09,
            "range": "± 2.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 357.08,
            "range": "± 5.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8858.68,
            "range": "± 1048.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7437.87,
            "range": "± 157.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9266.79,
            "range": "± 160.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 112.57,
            "range": "± 1.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 160.78,
            "range": "± 2.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 69.3,
            "range": "± 0.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 69.32,
            "range": "± 1.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 69.63,
            "range": "± 1.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 996975.8,
            "range": "± 191057.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1670312.1,
            "range": "± 17005.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1368283,
            "range": "± 12476.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9258.21,
            "range": "± 2945.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3658.77,
            "range": "± 35.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1054.95,
            "range": "± 7.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1092.61,
            "range": "± 21.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 263.29,
            "range": "± 2.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 305.91,
            "range": "± 10.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 691.51,
            "range": "± 9.15",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "62a3af2cd038be472f363954e12ea50910f8af72",
          "message": "Speed up operator calls by directly calling exec_native_fn_call",
          "timestamp": "2026-09-27T17:20:54+08:00",
          "tree_id": "24fd6c6d872e2cb545fa9578b4a0ec152ad7f383",
          "url": "https://github.com/schungx/rhai/commit/62a3af2cd038be472f363954e12ea50910f8af72"
        },
        "date": 1790501057315,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 359173.62,
            "range": "± 4553.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.29,
            "range": "± 0.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 71.9,
            "range": "± 0.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 513.13,
            "range": "± 6.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1015.51,
            "range": "± 16.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1040.44,
            "range": "± 15.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5648255.2,
            "range": "± 33380.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 380.52,
            "range": "± 5.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 431.61,
            "range": "± 6.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10172.31,
            "range": "± 183.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8739.55,
            "range": "± 220.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10884.27,
            "range": "± 190.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 132.46,
            "range": "± 77.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 190.58,
            "range": "± 3.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.94,
            "range": "± 2.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 78.83,
            "range": "± 1.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 78.58,
            "range": "± 2.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1063809.2,
            "range": "± 27712.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1878481.7,
            "range": "± 16571.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1547997.75,
            "range": "± 29148.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10788.26,
            "range": "± 103.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4583.83,
            "range": "± 130.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1302.73,
            "range": "± 34.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1357.76,
            "range": "± 23.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 290.52,
            "range": "± 5.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 356.38,
            "range": "± 5.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 789.32,
            "range": "± 10.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 748.77,
            "range": "± 21.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 219.85,
            "range": "± 3.40",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 297.12,
            "range": "± 4.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 175.05,
            "range": "± 3.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 174.46,
            "range": "± 3.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 216.89,
            "range": "± 1.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 319.83,
            "range": "± 7.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 352.9,
            "range": "± 4.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 382.29,
            "range": "± 8.20",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 179780.04,
            "range": "± 3571.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 265496.22,
            "range": "± 3267.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 256522.82,
            "range": "± 3071.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11967808.9,
            "range": "± 55185.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1876.45,
            "range": "± 16.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8223.72,
            "range": "± 86.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2908.91,
            "range": "± 28.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10975.64,
            "range": "± 132.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9901.61,
            "range": "± 164.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22034.48,
            "range": "± 506.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1781.31,
            "range": "± 26.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 277.2,
            "range": "± 5.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 939977.3,
            "range": "± 6706.44",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "fa352879d56884eef7faa3aaa6c8282ff3b25e8b",
          "message": "Speed up operator calls by directly calling exec_native_fn_call",
          "timestamp": "2026-09-27T17:35:16+08:00",
          "tree_id": "24fd6c6d872e2cb545fa9578b4a0ec152ad7f383",
          "url": "https://github.com/schungx/rhai/commit/fa352879d56884eef7faa3aaa6c8282ff3b25e8b"
        },
        "date": 1790501905413,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 286146.98,
            "range": "± 4708.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 22.53,
            "range": "± 0.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 65.13,
            "range": "± 1.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 380.91,
            "range": "± 9.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 874.58,
            "range": "± 15.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 900.44,
            "range": "± 10.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4485187.1,
            "range": "± 36861.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 344.21,
            "range": "± 5.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 369.05,
            "range": "± 6.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7995.78,
            "range": "± 98.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6890.67,
            "range": "± 68.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8974.07,
            "range": "± 131.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 114.33,
            "range": "± 1.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 166.23,
            "range": "± 3.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 70.93,
            "range": "± 0.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 71.47,
            "range": "± 1.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 71.49,
            "range": "± 0.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1151321,
            "range": "± 29352.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1630153.8,
            "range": "± 27390.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1340045,
            "range": "± 32542.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9847.77,
            "range": "± 92.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3924.61,
            "range": "± 54.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 995.85,
            "range": "± 15.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1039.33,
            "range": "± 10.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 262.06,
            "range": "± 4.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 292.05,
            "range": "± 6.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 636.41,
            "range": "± 11.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 611.83,
            "range": "± 8.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 189.61,
            "range": "± 5.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 247.63,
            "range": "± 3.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 148.26,
            "range": "± 3.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 147,
            "range": "± 3.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 174.21,
            "range": "± 4.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 247.89,
            "range": "± 3.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 335.09,
            "range": "± 4.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 275.11,
            "range": "± 5.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 160783.74,
            "range": "± 2968.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 233610.47,
            "range": "± 1294.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 224605.92,
            "range": "± 4445.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10918363.7,
            "range": "± 53012.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1489.33,
            "range": "± 17.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6650.6,
            "range": "± 62.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2409.48,
            "range": "± 27.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8553.04,
            "range": "± 115.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7814.25,
            "range": "± 128.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 16824.54,
            "range": "± 181.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1446.1,
            "range": "± 19.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 255.01,
            "range": "± 4.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 862728.8,
            "range": "± 13423.73",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "a6241621b3fc15a151a2e41a0f60e04943bd79ee",
          "message": "Speed up operator calls by directly calling exec_native_fn_call",
          "timestamp": "2026-09-27T17:37:12+08:00",
          "tree_id": "eac1176d55041bf0900ca883d0de7a3e6868b0b8",
          "url": "https://github.com/schungx/rhai/commit/a6241621b3fc15a151a2e41a0f60e04943bd79ee"
        },
        "date": 1790502071196,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 365009.75,
            "range": "± 5327.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.26,
            "range": "± 0.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 69.84,
            "range": "± 0.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 525.63,
            "range": "± 204.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1008.62,
            "range": "± 21.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1036.9,
            "range": "± 18.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5541810.25,
            "range": "± 317534.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 381.23,
            "range": "± 4.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 413.79,
            "range": "± 8.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 9929.54,
            "range": "± 215.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8494.22,
            "range": "± 167.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10473.42,
            "range": "± 94.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 131.58,
            "range": "± 1.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 190.58,
            "range": "± 2.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.86,
            "range": "± 2.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 78.92,
            "range": "± 2.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 78.73,
            "range": "± 1.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1063867.9,
            "range": "± 12539.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1861721.6,
            "range": "± 18205.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1524857,
            "range": "± 33825.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 11164.36,
            "range": "± 58.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4746.03,
            "range": "± 92.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1208.02,
            "range": "± 14.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1311.82,
            "range": "± 21.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 284.01,
            "range": "± 6.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 329.86,
            "range": "± 13.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 709.29,
            "range": "± 11.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 718.68,
            "range": "± 28.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 216.69,
            "range": "± 3.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 294.68,
            "range": "± 4.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 172.57,
            "range": "± 2.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 172.66,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 204.68,
            "range": "± 1.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 331.49,
            "range": "± 5.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 356.88,
            "range": "± 5.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 390.37,
            "range": "± 7.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 199366.98,
            "range": "± 2977.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 287867.3,
            "range": "± 3925.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 276593.5,
            "range": "± 2796.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12654601.9,
            "range": "± 93077.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1908.33,
            "range": "± 26.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8258.37,
            "range": "± 91.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2973.44,
            "range": "± 43.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10852.94,
            "range": "± 127.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9915.3,
            "range": "± 849.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22486.06,
            "range": "± 314.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1861.5,
            "range": "± 36.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 286.54,
            "range": "± 14.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 999050.15,
            "range": "± 11574.58",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "f7d3ec5d84d4db0c94ef3d30a7086dc611dbc20a",
          "message": "Fix feature gate",
          "timestamp": "2026-09-30T00:22:08+08:00",
          "tree_id": "db8ba762c52bfbe5b357002b69736d71f3177fbd",
          "url": "https://github.com/schungx/rhai/commit/f7d3ec5d84d4db0c94ef3d30a7086dc611dbc20a"
        },
        "date": 1790699137408,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 281872.51,
            "range": "± 3094.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.52,
            "range": "± 0.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 67.04,
            "range": "± 6.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 388.65,
            "range": "± 6.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 867.82,
            "range": "± 6.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 890.81,
            "range": "± 41.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4677762.7,
            "range": "± 45242.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 342.4,
            "range": "± 19.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 368.56,
            "range": "± 6.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8111.22,
            "range": "± 49.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6871.22,
            "range": "± 65.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9001.8,
            "range": "± 94.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 120.11,
            "range": "± 5.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 171.23,
            "range": "± 4.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 72.28,
            "range": "± 4.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 71.4,
            "range": "± 2.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 70.64,
            "range": "± 1.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1254159.6,
            "range": "± 88401.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1630127.5,
            "range": "± 20865.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1343771.2,
            "range": "± 18748.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10267.33,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4274.08,
            "range": "± 98.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1007.87,
            "range": "± 13.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1032.54,
            "range": "± 22.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 258.1,
            "range": "± 5.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 288.86,
            "range": "± 6.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 609.65,
            "range": "± 6.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 597.03,
            "range": "± 9.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 189.28,
            "range": "± 5.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 250.82,
            "range": "± 3.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 147.12,
            "range": "± 3.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 148.25,
            "range": "± 2.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 170.75,
            "range": "± 2.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 248.73,
            "range": "± 2.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 286.79,
            "range": "± 5.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 285.98,
            "range": "± 14.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 179158.91,
            "range": "± 3270.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 250273.84,
            "range": "± 3416.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 237902.01,
            "range": "± 1341.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10809167.8,
            "range": "± 89505.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1482.79,
            "range": "± 14.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6613.72,
            "range": "± 169.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2351.93,
            "range": "± 18.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8650.06,
            "range": "± 89.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7871.62,
            "range": "± 80.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17055.68,
            "range": "± 167.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1440.72,
            "range": "± 20.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 232.93,
            "range": "± 4.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 896748.35,
            "range": "± 13619.69",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "bec41df8acdfffe734f360b9e83245763abea218",
          "message": "Merge branch 'main' of https://github.com/rhaiscript/rhai",
          "timestamp": "2026-09-30T00:24:39+08:00",
          "tree_id": "425cbc40a637c58fa8e0cc6a2a6541dd6d8d94a2",
          "url": "https://github.com/schungx/rhai/commit/bec41df8acdfffe734f360b9e83245763abea218"
        },
        "date": 1790699280668,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 188887.5,
            "range": "± 3432.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 12.31,
            "range": "± 13.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 35.63,
            "range": "± 1.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 255.21,
            "range": "± 5.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 560.44,
            "range": "± 19.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 570.54,
            "range": "± 16.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3035283.17,
            "range": "± 188379.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 228.98,
            "range": "± 2.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 247.42,
            "range": "± 2.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5499.23,
            "range": "± 178.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4740.07,
            "range": "± 197.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 5989.88,
            "range": "± 29.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 79.06,
            "range": "± 0.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 118.1,
            "range": "± 4.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 50.83,
            "range": "± 0.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 50.74,
            "range": "± 0.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 50.99,
            "range": "± 0.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 660861.8,
            "range": "± 27711.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1135104.05,
            "range": "± 65151.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 966922.4,
            "range": "± 11172.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6479.16,
            "range": "± 477.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2478.24,
            "range": "± 103.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 702.22,
            "range": "± 33.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 690.55,
            "range": "± 18.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 159.21,
            "range": "± 1.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 177.84,
            "range": "± 5.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 354.98,
            "range": "± 8.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 373.88,
            "range": "± 17.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 125.85,
            "range": "± 1.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 173.53,
            "range": "± 5.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 99.49,
            "range": "± 1.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 95.17,
            "range": "± 3.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 114.74,
            "range": "± 1.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 173.46,
            "range": "± 8.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 184.3,
            "range": "± 4.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 198.29,
            "range": "± 3.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 102221.94,
            "range": "± 3328.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 145334.28,
            "range": "± 2516.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 144861.8,
            "range": "± 115038.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6692955.1,
            "range": "± 301319.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1029.57,
            "range": "± 1346.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5171.04,
            "range": "± 4167.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1677.73,
            "range": "± 77.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6040.08,
            "range": "± 84.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5420.44,
            "range": "± 265.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12604.35,
            "range": "± 1090.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1044.15,
            "range": "± 93.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 157.79,
            "range": "± 3.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 527042.32,
            "range": "± 33479.73",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "025b891788d38e35f250972a92ac18e89b4dc627",
          "message": "Fix links in CHANGELOG",
          "timestamp": "2026-09-30T00:39:51+08:00",
          "tree_id": "aff9efb98519c2839b04bfc54524ded263cda185",
          "url": "https://github.com/schungx/rhai/commit/025b891788d38e35f250972a92ac18e89b4dc627"
        },
        "date": 1790700196916,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 276128.83,
            "range": "± 4359.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.11,
            "range": "± 0.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 82.14,
            "range": "± 7.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 386.96,
            "range": "± 6.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 870.1,
            "range": "± 10.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 898.26,
            "range": "± 10.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4387264.6,
            "range": "± 59795.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 330.66,
            "range": "± 22.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 351.98,
            "range": "± 7.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8086.04,
            "range": "± 111.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7036.66,
            "range": "± 414.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8944.65,
            "range": "± 74.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 114.03,
            "range": "± 1.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 166.5,
            "range": "± 3.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 71.21,
            "range": "± 1.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 71.26,
            "range": "± 2.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 70.59,
            "range": "± 0.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1254276.2,
            "range": "± 48027.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1628400.5,
            "range": "± 26505.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1332894.8,
            "range": "± 367889.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10299.92,
            "range": "± 130.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4107.82,
            "range": "± 37.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 988.75,
            "range": "± 12.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1066.01,
            "range": "± 16.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 265.53,
            "range": "± 4.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 292.22,
            "range": "± 7.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 642.18,
            "range": "± 33.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 637.01,
            "range": "± 8.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 189.23,
            "range": "± 4.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 247.49,
            "range": "± 3.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 148.52,
            "range": "± 5.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 149.82,
            "range": "± 3.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 170.94,
            "range": "± 10.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 249.27,
            "range": "± 2.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 299.4,
            "range": "± 3.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 297.37,
            "range": "± 3.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 180462,
            "range": "± 3670.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 246638.56,
            "range": "± 1147.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 238355.17,
            "range": "± 2371.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10754283.5,
            "range": "± 144076.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1541.03,
            "range": "± 22.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6729.82,
            "range": "± 88.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2394.08,
            "range": "± 24.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8719.55,
            "range": "± 89.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7879.44,
            "range": "± 189.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 16940.46,
            "range": "± 145.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1463.01,
            "range": "± 24.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 237.18,
            "range": "± 4.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 936935.2,
            "range": "± 9329.98",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "8bd31196553f877f3c266447cf26923a1528bf16",
          "message": "Fix feature gating",
          "timestamp": "2026-09-30T00:42:56+08:00",
          "tree_id": "7280a1c5c2acc8e09a409bc0d4ccac22acddd160",
          "url": "https://github.com/schungx/rhai/commit/8bd31196553f877f3c266447cf26923a1528bf16"
        },
        "date": 1790700400320,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 364165.12,
            "range": "± 5708.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.37,
            "range": "± 0.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 72.66,
            "range": "± 1.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 516.6,
            "range": "± 6.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1000.18,
            "range": "± 22.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1039.86,
            "range": "± 11.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5679690.4,
            "range": "± 57936.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 389.31,
            "range": "± 8.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 433.41,
            "range": "± 2.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10130.1,
            "range": "± 201.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8737.53,
            "range": "± 103.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10702.66,
            "range": "± 134.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 132.17,
            "range": "± 12.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 191.14,
            "range": "± 1.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 79.69,
            "range": "± 2.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 79.7,
            "range": "± 2.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 79.22,
            "range": "± 2.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1057009.9,
            "range": "± 12439.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1862122.3,
            "range": "± 17402.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1528757.6,
            "range": "± 26287.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10665.87,
            "range": "± 89.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4551.68,
            "range": "± 53.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1307.99,
            "range": "± 21.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1338.13,
            "range": "± 45.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 292.85,
            "range": "± 4.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 335.62,
            "range": "± 5.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 696.44,
            "range": "± 10.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 719.04,
            "range": "± 7.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 216.55,
            "range": "± 4.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 292.7,
            "range": "± 2.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 173.94,
            "range": "± 2.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 171.53,
            "range": "± 2.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 211.49,
            "range": "± 1.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 344.04,
            "range": "± 2.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 370.13,
            "range": "± 4.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 413.39,
            "range": "± 6.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 188101.54,
            "range": "± 2810.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 280303.67,
            "range": "± 4652.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 278901.03,
            "range": "± 5416.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 13109665.1,
            "range": "± 63178.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1890.1,
            "range": "± 28.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8163.1,
            "range": "± 193.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2907.66,
            "range": "± 20.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10692.33,
            "range": "± 78.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9802.81,
            "range": "± 100.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22491.54,
            "range": "± 315.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1788.83,
            "range": "± 34.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 287.39,
            "range": "± 6.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 972771.35,
            "range": "± 12225.23",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "a7d6a34f1fc441d2a459849a39dfb346522c7dca",
          "message": "VM: Revamp loops handling",
          "timestamp": "2026-09-30T14:13:37+08:00",
          "tree_id": "65717b114b2166932607ffaca8551cba319aa2cd",
          "url": "https://github.com/schungx/rhai/commit/a7d6a34f1fc441d2a459849a39dfb346522c7dca"
        },
        "date": 1790749052917,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 366646.36,
            "range": "± 7032.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.71,
            "range": "± 0.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 75.25,
            "range": "± 1.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 500.26,
            "range": "± 9.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1147.47,
            "range": "± 20.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1177.55,
            "range": "± 27.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5995218.1,
            "range": "± 52748.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 445.81,
            "range": "± 9.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 479.73,
            "range": "± 5.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10340.98,
            "range": "± 140.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8863.79,
            "range": "± 102.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 11695.03,
            "range": "± 160.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 153.83,
            "range": "± 9.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 226.65,
            "range": "± 6.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 91.69,
            "range": "± 0.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 91.62,
            "range": "± 1.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 91.04,
            "range": "± 0.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1697575.35,
            "range": "± 110075.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 2143668,
            "range": "± 27230.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1758525.25,
            "range": "± 44581.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 13056.08,
            "range": "± 3634.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 5219.03,
            "range": "± 145.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1320.8,
            "range": "± 18.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1376.57,
            "range": "± 18.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 333.33,
            "range": "± 4.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 373.28,
            "range": "± 11.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 732.91,
            "range": "± 11.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 795.16,
            "range": "± 7.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 258.95,
            "range": "± 13.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 338.44,
            "range": "± 20.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 206.04,
            "range": "± 8.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 201.03,
            "range": "± 6.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 222.46,
            "range": "± 3.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 335.27,
            "range": "± 4.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 366.63,
            "range": "± 6.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 399.91,
            "range": "± 6.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 231754.96,
            "range": "± 4982.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 302380.25,
            "range": "± 1634.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 291640.08,
            "range": "± 1679.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 14299556,
            "range": "± 65936.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1907.48,
            "range": "± 20.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8664.05,
            "range": "± 65.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3213.4,
            "range": "± 38.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11138.75,
            "range": "± 139.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 10200.47,
            "range": "± 137.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22438.02,
            "range": "± 213.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1846.43,
            "range": "± 35.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 289.96,
            "range": "± 5.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 1159998.9,
            "range": "± 16815.58",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "1ea49977e68a1171e37629c594cfd2caa1bd656c",
          "message": "VM: Revamp loops handling",
          "timestamp": "2026-09-30T14:18:34+08:00",
          "tree_id": "d7da0b2fc8a812b287f6eda2e981d353cd6e4a56",
          "url": "https://github.com/schungx/rhai/commit/1ea49977e68a1171e37629c594cfd2caa1bd656c"
        },
        "date": 1790749346733,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 360925.69,
            "range": "± 11024.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.02,
            "range": "± 0.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 70.89,
            "range": "± 1.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 511.81,
            "range": "± 10.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1003.81,
            "range": "± 18.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1031.61,
            "range": "± 11.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 5614243.8,
            "range": "± 49591.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 383.52,
            "range": "± 12.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 433.73,
            "range": "± 10.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10212.28,
            "range": "± 163.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8718.74,
            "range": "± 136.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10685.69,
            "range": "± 189.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 130.39,
            "range": "± 1.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 189.74,
            "range": "± 3.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.62,
            "range": "± 2.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 79.06,
            "range": "± 1.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 78.86,
            "range": "± 1.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1061784.4,
            "range": "± 481847.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1862594.7,
            "range": "± 15065.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1539543.3,
            "range": "± 16642.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10803.3,
            "range": "± 2097.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4512.91,
            "range": "± 43.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1230.48,
            "range": "± 18.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1287.3,
            "range": "± 29.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 296.3,
            "range": "± 4.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 332.06,
            "range": "± 6.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 687.16,
            "range": "± 7.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 701.39,
            "range": "± 9.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 211.93,
            "range": "± 1.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 294.51,
            "range": "± 2.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 175.14,
            "range": "± 2.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 177.32,
            "range": "± 2.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 211.05,
            "range": "± 5.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 372.7,
            "range": "± 6.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 347.08,
            "range": "± 2.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 409.62,
            "range": "± 33.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 186424.23,
            "range": "± 1646.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 260736.9,
            "range": "± 3725.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 256926.2,
            "range": "± 1861.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12051285.6,
            "range": "± 49196.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1935.84,
            "range": "± 27.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8793.88,
            "range": "± 117.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3207.04,
            "range": "± 27.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11241.05,
            "range": "± 126.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 10370.48,
            "range": "± 155.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 23962.68,
            "range": "± 277.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1905.25,
            "range": "± 34.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 316.47,
            "range": "± 10.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 980187.1,
            "range": "± 18887.69",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "3a3fb5568e647707deb5682fada48ad2e4b6a96b",
          "message": "Improve AGENTS.md and add one specifically for Grain.",
          "timestamp": "2026-09-30T14:20:34+08:00",
          "tree_id": "395845a9685c0904ba8227890423a30900ee6553",
          "url": "https://github.com/schungx/rhai/commit/3a3fb5568e647707deb5682fada48ad2e4b6a96b"
        },
        "date": 1790763278858,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 333213.55,
            "range": "± 7647.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 21.05,
            "range": "± 0.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 60.52,
            "range": "± 1.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 444.66,
            "range": "± 3.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 842.51,
            "range": "± 4.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 881.32,
            "range": "± 9.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4800839.3,
            "range": "± 55941.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 320.35,
            "range": "± 2.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 352.44,
            "range": "± 7.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8734.34,
            "range": "± 102.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7514.27,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9248.47,
            "range": "± 211.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 112.45,
            "range": "± 1.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 163.47,
            "range": "± 2.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 69.39,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 69.15,
            "range": "± 1.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 69.74,
            "range": "± 1.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 991350.8,
            "range": "± 13391.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1691305.9,
            "range": "± 58543.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1383126.8,
            "range": "± 13488.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9261.04,
            "range": "± 51.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3642.03,
            "range": "± 38.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1063.51,
            "range": "± 21.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1103.53,
            "range": "± 8.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 257.04,
            "range": "± 3.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 297.26,
            "range": "± 1.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 728.6,
            "range": "± 11.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 713.22,
            "range": "± 10.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 180.32,
            "range": "± 1.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 242.58,
            "range": "± 1.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 142.44,
            "range": "± 0.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 137.53,
            "range": "± 1.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 190.84,
            "range": "± 2.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 302.19,
            "range": "± 1.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 331.94,
            "range": "± 2.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 351.69,
            "range": "± 2.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 150943.3,
            "range": "± 3275.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 219226.67,
            "range": "± 2809.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 210950.5,
            "range": "± 3689.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11324517,
            "range": "± 132757.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1701.72,
            "range": "± 110.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 7251.28,
            "range": "± 130.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2707.51,
            "range": "± 100.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9675.26,
            "range": "± 175.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8823.1,
            "range": "± 142.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 19372.01,
            "range": "± 239.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1491.19,
            "range": "± 83.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 226.45,
            "range": "± 89.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 747881.5,
            "range": "± 18468.94",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "1f17437dd0695fbed365ba50ebfc860ccefb36c9",
          "message": "Revise comments and AGENTS.md",
          "timestamp": "2026-10-01T09:13:47+08:00",
          "tree_id": "a5900102fa70536239c46ecf6d4a748f60f89a8f",
          "url": "https://github.com/schungx/rhai/commit/1f17437dd0695fbed365ba50ebfc860ccefb36c9"
        },
        "date": 1790818162733,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 198720.84,
            "range": "± 5030.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 12.02,
            "range": "± 1.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 39.1,
            "range": "± 8.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 275.4,
            "range": "± 12.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 598.33,
            "range": "± 55.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 610.89,
            "range": "± 29.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2916774.58,
            "range": "± 197495.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 237.21,
            "range": "± 56.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 245.59,
            "range": "± 11.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5743.81,
            "range": "± 244.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5030.17,
            "range": "± 125.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6264.88,
            "range": "± 212.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 81.41,
            "range": "± 4.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 125.08,
            "range": "± 2.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 53.62,
            "range": "± 2.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 53.25,
            "range": "± 2.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 53.28,
            "range": "± 4.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 679302.7,
            "range": "± 18517.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1086439.15,
            "range": "± 46109.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1055023.65,
            "range": "± 37751.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6165.7,
            "range": "± 327.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2532.91,
            "range": "± 190.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 675.71,
            "range": "± 331.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 709.17,
            "range": "± 63.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 156.57,
            "range": "± 1.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 183.52,
            "range": "± 4.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 354.63,
            "range": "± 9.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 399.32,
            "range": "± 20.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 131.74,
            "range": "± 19.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 175.98,
            "range": "± 11.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 97.93,
            "range": "± 2.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 100.26,
            "range": "± 10.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 120.57,
            "range": "± 4.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 184.49,
            "range": "± 3.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 194.74,
            "range": "± 7.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 205.87,
            "range": "± 5.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 106204.2,
            "range": "± 4723.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 148290.54,
            "range": "± 5915.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 144674.46,
            "range": "± 5580.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6880900.8,
            "range": "± 191267.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1051.06,
            "range": "± 80.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4665.72,
            "range": "± 231.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1665.26,
            "range": "± 76.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6032.79,
            "range": "± 319.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5664.29,
            "range": "± 130.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12774.92,
            "range": "± 196.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1005.57,
            "range": "± 42.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 170.26,
            "range": "± 11.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 540278.25,
            "range": "± 9566.48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8d55dd5208eae37d2c90add9397b9197e6d739f",
          "message": "Merge pull request #1173 from rhaiscript/vm-support-custom-syntax\n\nVM: Support Custom Syntax",
          "timestamp": "2026-10-03T11:00:30+08:00",
          "tree_id": "16cb98dfaac408f6e59e67e2e690dc334faf2fd3",
          "url": "https://github.com/schungx/rhai/commit/d8d55dd5208eae37d2c90add9397b9197e6d739f"
        },
        "date": 1790996702280,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 220957.96,
            "range": "± 5371.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.78,
            "range": "± 0.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 51.55,
            "range": "± 0.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 283.13,
            "range": "± 10.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 635.43,
            "range": "± 16.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 649.41,
            "range": "± 7.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3066157.6,
            "range": "± 20199.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 256.79,
            "range": "± 2.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 268.65,
            "range": "± 3.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 6575.89,
            "range": "± 250.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5656.68,
            "range": "± 680.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6643.59,
            "range": "± 156.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 91.22,
            "range": "± 0.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 130.54,
            "range": "± 1.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 56.7,
            "range": "± 0.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 56.7,
            "range": "± 0.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 56.78,
            "range": "± 3.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 776179.7,
            "range": "± 5947.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1299832.7,
            "range": "± 11911.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1099489.9,
            "range": "± 8284.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6934.57,
            "range": "± 76.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2833.18,
            "range": "± 31.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 771.81,
            "range": "± 12.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 801.29,
            "range": "± 15.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 178.11,
            "range": "± 3.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 195.87,
            "range": "± 2.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 415.42,
            "range": "± 9.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 409.5,
            "range": "± 5.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 144.24,
            "range": "± 1.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 185.2,
            "range": "± 1.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 109.55,
            "range": "± 18.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 112.03,
            "range": "± 2.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 122.05,
            "range": "± 26.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 185.6,
            "range": "± 5.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 198.93,
            "range": "± 2.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 211.29,
            "range": "± 2.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 116617.07,
            "range": "± 996.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 160148.45,
            "range": "± 938.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 154150.52,
            "range": "± 1186.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 7351487.6,
            "range": "± 1326020.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1220.89,
            "range": "± 16.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5658.52,
            "range": "± 985.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1949.43,
            "range": "± 29.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6995.68,
            "range": "± 1422.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 6292.17,
            "range": "± 133.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 15225.07,
            "range": "± 2560.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1389.5,
            "range": "± 259.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 187.77,
            "range": "± 4.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 558655.75,
            "range": "± 6142.79",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "3a28c84a582a7fa23a5ada3450b85660dd3417e2",
          "message": "Fix no-std",
          "timestamp": "2026-10-05T09:35:13+08:00",
          "tree_id": "4649a7109fde739a424c5ec46c046c906b186d18",
          "url": "https://github.com/schungx/rhai/commit/3a28c84a582a7fa23a5ada3450b85660dd3417e2"
        },
        "date": 1791165447892,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 367313.26,
            "range": "± 6743.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.67,
            "range": "± 0.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 71.9,
            "range": "± 2.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 501.87,
            "range": "± 15.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1011.31,
            "range": "± 20.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1026.03,
            "range": "± 21.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 6067982.1,
            "range": "± 139194.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 417.34,
            "range": "± 5.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 447.48,
            "range": "± 41.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10027.99,
            "range": "± 255.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8540.59,
            "range": "± 115.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10535.74,
            "range": "± 371.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 129.35,
            "range": "± 3.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 191.45,
            "range": "± 2.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.15,
            "range": "± 1.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 78.25,
            "range": "± 1.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 77.99,
            "range": "± 2.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1060912.8,
            "range": "± 22462.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1931567,
            "range": "± 29913.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1532577.1,
            "range": "± 18198.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 11009.15,
            "range": "± 124.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4733.02,
            "range": "± 55.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1306.41,
            "range": "± 28.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1316.76,
            "range": "± 31.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 342.93,
            "range": "± 10.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 359.54,
            "range": "± 2.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 732.63,
            "range": "± 11.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 703.95,
            "range": "± 6.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 214.61,
            "range": "± 2.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 298.8,
            "range": "± 4.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 174.04,
            "range": "± 31.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 176.13,
            "range": "± 2.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 208.03,
            "range": "± 2.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 317.29,
            "range": "± 13.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 352.81,
            "range": "± 4.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 363.23,
            "range": "± 32.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 178103.45,
            "range": "± 2928.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 284321.42,
            "range": "± 3863.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 281948.35,
            "range": "± 8975.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11911114.6,
            "range": "± 64774.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1929.51,
            "range": "± 27.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8264.29,
            "range": "± 105.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2957.34,
            "range": "± 49.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11059.15,
            "range": "± 193.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9915.51,
            "range": "± 230.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22305.11,
            "range": "± 402.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1837.63,
            "range": "± 21.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 280.01,
            "range": "± 4.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 970710.45,
            "range": "± 12073.93",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "7c906178864fe33d4b72468696887cc9e3323ee3",
          "message": "Fix bug in constant caps.",
          "timestamp": "2026-10-05T21:41:59+08:00",
          "tree_id": "a1e1ee0e2d007e732845a051350712ae199ab67b",
          "url": "https://github.com/schungx/rhai/commit/7c906178864fe33d4b72468696887cc9e3323ee3"
        },
        "date": 1791207958963,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 361822.96,
            "range": "± 7683.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.65,
            "range": "± 0.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 71.29,
            "range": "± 0.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 517.27,
            "range": "± 7.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1022.44,
            "range": "± 25.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1054.43,
            "range": "± 19.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 6055207.1,
            "range": "± 61138.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 409.74,
            "range": "± 6.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 442.02,
            "range": "± 9.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10161.86,
            "range": "± 139.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8624.94,
            "range": "± 201.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10600.95,
            "range": "± 6260.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 128.35,
            "range": "± 1.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 190.44,
            "range": "± 2.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.14,
            "range": "± 2.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 78.13,
            "range": "± 1.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 77.95,
            "range": "± 1.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1060506.4,
            "range": "± 8581.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1873274.6,
            "range": "± 17294.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1528882.5,
            "range": "± 19217.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10869.95,
            "range": "± 114.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4485.2,
            "range": "± 55.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1326.56,
            "range": "± 20.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1420.14,
            "range": "± 23.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 297.13,
            "range": "± 14.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 345.99,
            "range": "± 5.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 743.27,
            "range": "± 22.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 750.8,
            "range": "± 30.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 219.05,
            "range": "± 10.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 298.69,
            "range": "± 4.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 175.73,
            "range": "± 3.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 173.18,
            "range": "± 2.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 215.71,
            "range": "± 14.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 316.26,
            "range": "± 4.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 366.17,
            "range": "± 4.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 380.31,
            "range": "± 10.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 188768.31,
            "range": "± 7144.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 277410.93,
            "range": "± 4637.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 257889.77,
            "range": "± 3936.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12016771.8,
            "range": "± 85931.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1921.14,
            "range": "± 42.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8205.94,
            "range": "± 92.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2962.29,
            "range": "± 27.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10881.78,
            "range": "± 156.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9906.59,
            "range": "± 181.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22481.06,
            "range": "± 704.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1754.89,
            "range": "± 34.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 271.46,
            "range": "± 6.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 970788.2,
            "range": "± 10894.11",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "679378f4919af7e3cdff21d22ff1dd74c085827b",
          "message": "Fix bug in constant caps.",
          "timestamp": "2026-10-05T21:47:10+08:00",
          "tree_id": "d437133d775a11cc9ee05d8dc74f31f8bdbff98b",
          "url": "https://github.com/schungx/rhai/commit/679378f4919af7e3cdff21d22ff1dd74c085827b"
        },
        "date": 1791208245354,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 360566.15,
            "range": "± 6614.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.65,
            "range": "± 0.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 69.52,
            "range": "± 0.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 507.03,
            "range": "± 15.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1008.35,
            "range": "± 8.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1057.22,
            "range": "± 10.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 6109158.6,
            "range": "± 51970.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 412.04,
            "range": "± 9.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 439.3,
            "range": "± 16.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10149.24,
            "range": "± 211.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8670.26,
            "range": "± 140.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10840.33,
            "range": "± 215.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 127.7,
            "range": "± 1.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 189.87,
            "range": "± 6.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 78.26,
            "range": "± 1.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 78.46,
            "range": "± 70.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 78.15,
            "range": "± 1.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1058181.6,
            "range": "± 11877.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1914001.5,
            "range": "± 26748.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1540327.8,
            "range": "± 18620.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 11235.35,
            "range": "± 97.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4638.15,
            "range": "± 53.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1268.74,
            "range": "± 17.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1400.87,
            "range": "± 466.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 302.18,
            "range": "± 3.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 367.96,
            "range": "± 12.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 709.63,
            "range": "± 9.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 714.23,
            "range": "± 9.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 224.63,
            "range": "± 2.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 298.49,
            "range": "± 3.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 174.45,
            "range": "± 2.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 172.38,
            "range": "± 2.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 211.74,
            "range": "± 2.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 330.73,
            "range": "± 11.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 354.57,
            "range": "± 6.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 379.56,
            "range": "± 2.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 186267,
            "range": "± 3229.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 278960.5,
            "range": "± 5501.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 265170.23,
            "range": "± 3540.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12032950.6,
            "range": "± 95090.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1890.51,
            "range": "± 40.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8217.67,
            "range": "± 100.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2939.67,
            "range": "± 41.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10817.17,
            "range": "± 96.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9915.46,
            "range": "± 868.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22421.77,
            "range": "± 444.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1770.43,
            "range": "± 84.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 279.15,
            "range": "± 7.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 971845,
            "range": "± 10088.11",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0774927d4adb6b62ce9f93cbf62a2c5e41095aa4",
          "message": "Merge pull request #1179 from rhaiscript/vm-support-modules\n\nVM: Support modules",
          "timestamp": "2026-10-06T17:00:28+08:00",
          "tree_id": "a0b098ce5eec070bb6fbb5ff5b02eb216ff6aba6",
          "url": "https://github.com/schungx/rhai/commit/0774927d4adb6b62ce9f93cbf62a2c5e41095aa4"
        },
        "date": 1791277499280,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 365094.66,
            "range": "± 11031.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.34,
            "range": "± 0.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 73.78,
            "range": "± 1.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 485.22,
            "range": "± 7.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1055.38,
            "range": "± 33.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1107.89,
            "range": "± 13.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4890742.1,
            "range": "± 32140.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 437.91,
            "range": "± 7.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 467.69,
            "range": "± 7.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10267.33,
            "range": "± 113.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8872.98,
            "range": "± 136.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 11752.53,
            "range": "± 144.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 153.37,
            "range": "± 3.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 221.8,
            "range": "± 3.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 95.32,
            "range": "± 1.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 94.88,
            "range": "± 1.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 95.13,
            "range": "± 0.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1442133.3,
            "range": "± 24601.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 2198937.4,
            "range": "± 90576.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1701723.7,
            "range": "± 20436",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 12714.96,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 5045.48,
            "range": "± 63.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1258.28,
            "range": "± 34.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1321.84,
            "range": "± 17.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 311.09,
            "range": "± 4.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 353.26,
            "range": "± 5.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 776.18,
            "range": "± 8.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 764.27,
            "range": "± 11.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 242.57,
            "range": "± 2.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 323.07,
            "range": "± 6.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 195.64,
            "range": "± 2.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 199.12,
            "range": "± 12.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 277.15,
            "range": "± 5.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 330.94,
            "range": "± 2.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 370.32,
            "range": "± 6.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 375.67,
            "range": "± 4.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 211478.48,
            "range": "± 1834.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 303011.37,
            "range": "± 2087.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 289885.29,
            "range": "± 3216.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 13135868,
            "range": "± 128018.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1959.81,
            "range": "± 28.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8545.84,
            "range": "± 129.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2942.22,
            "range": "± 40.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11063.85,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 10084.99,
            "range": "± 226.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22001.16,
            "range": "± 215.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1873.15,
            "range": "± 21.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 319.56,
            "range": "± 7.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 1108359.8,
            "range": "± 9522.39",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "1669a83e1ff33d7382c5e5ba777fe367f0f3180f",
          "message": "Doc updates",
          "timestamp": "2026-10-07T08:19:15+08:00",
          "tree_id": "fd00fe5aefd9f2cfbcd09099ebf8b976ec0d503a",
          "url": "https://github.com/schungx/rhai/commit/1669a83e1ff33d7382c5e5ba777fe367f0f3180f"
        },
        "date": 1791332569138,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 405542.53,
            "range": "± 8973.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.45,
            "range": "± 0.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 74.01,
            "range": "± 1.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 502.35,
            "range": "± 8.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 970.36,
            "range": "± 8.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1016.98,
            "range": "± 17.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4569822.5,
            "range": "± 43409.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 397.01,
            "range": "± 7.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 440.52,
            "range": "± 5.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10012.8,
            "range": "± 233.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8471.25,
            "range": "± 130.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10516.93,
            "range": "± 147.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 134.67,
            "range": "± 2.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 194.2,
            "range": "± 3.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.29,
            "range": "± 1.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.15,
            "range": "± 1.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.12,
            "range": "± 0.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1093019.1,
            "range": "± 32508.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1884205,
            "range": "± 20367.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1535209.8,
            "range": "± 26125.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10706.11,
            "range": "± 81.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4333.83,
            "range": "± 36.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1232.24,
            "range": "± 21.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1276.04,
            "range": "± 30.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 285.23,
            "range": "± 15.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 328.25,
            "range": "± 8.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 746.85,
            "range": "± 75.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 729.28,
            "range": "± 12.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 225.93,
            "range": "± 16.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 299.37,
            "range": "± 1.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 173.82,
            "range": "± 1.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 174.28,
            "range": "± 2.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 224.98,
            "range": "± 4.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 366.37,
            "range": "± 7.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 384.53,
            "range": "± 8.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 425.97,
            "range": "± 5.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 175889.22,
            "range": "± 3079.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 284565.8,
            "range": "± 3767.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 277940.6,
            "range": "± 9657.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11916845.6,
            "range": "± 75455.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1888.87,
            "range": "± 32.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8281.11,
            "range": "± 123.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3079.23,
            "range": "± 39.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10967.06,
            "range": "± 276.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9958.35,
            "range": "± 256.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22472.13,
            "range": "± 675.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1831.92,
            "range": "± 32.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 275.65,
            "range": "± 12.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 955742.25,
            "range": "± 12738.88",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "804aca7f6cd7c858c1219ca89ece18d1342b276f",
          "message": "Doc updates",
          "timestamp": "2026-10-07T08:31:30+08:00",
          "tree_id": "b3eb70801b3df9c1882a873cbf51c50d7b0604c5",
          "url": "https://github.com/schungx/rhai/commit/804aca7f6cd7c858c1219ca89ece18d1342b276f"
        },
        "date": 1791333504074,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 316308.34,
            "range": "± 3858.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.09,
            "range": "± 0.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 67.53,
            "range": "± 1.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 381.47,
            "range": "± 5.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 832.9,
            "range": "± 11.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 867.34,
            "range": "± 14.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4022950.2,
            "range": "± 31244.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 337.05,
            "range": "± 4.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 362.51,
            "range": "± 4.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7946.9,
            "range": "± 88.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6976.42,
            "range": "± 147.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9094.48,
            "range": "± 117.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 119.46,
            "range": "± 12.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 169.79,
            "range": "± 5.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.38,
            "range": "± 0.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.48,
            "range": "± 0.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.57,
            "range": "± 1.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1007973.8,
            "range": "± 14181.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1728333.2,
            "range": "± 53607.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1455006.56,
            "range": "± 119481.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9360.96,
            "range": "± 74.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3790.63,
            "range": "± 49.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 979.13,
            "range": "± 10.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1006.72,
            "range": "± 17.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 244.45,
            "range": "± 3.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 277.48,
            "range": "± 20.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 563.1,
            "range": "± 2.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 572.33,
            "range": "± 5.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 190.92,
            "range": "± 3.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 255.48,
            "range": "± 6.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 151.66,
            "range": "± 2.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 153.79,
            "range": "± 20.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 178.22,
            "range": "± 2.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 277.22,
            "range": "± 2.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 293.47,
            "range": "± 11.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 311.49,
            "range": "± 4.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 160679.3,
            "range": "± 1506.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 233941.65,
            "range": "± 1743.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 225599.85,
            "range": "± 1479.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10016843.2,
            "range": "± 152017.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1510.88,
            "range": "± 11.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6545.87,
            "range": "± 63.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2410.8,
            "range": "± 31.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8603.5,
            "range": "± 102.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7830.36,
            "range": "± 57.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17155.72,
            "range": "± 150.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1468.73,
            "range": "± 20.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 236.91,
            "range": "± 4.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 821039.1,
            "range": "± 8013.4",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "007037a5a7f2f54ee6c57535373a1be1605746bb",
          "message": "Fix bug in constant assignment",
          "timestamp": "2026-10-13T14:47:52+08:00",
          "tree_id": "46c4581ba3df218124ae5beb7497e0d59d47edcc",
          "url": "https://github.com/schungx/rhai/commit/007037a5a7f2f54ee6c57535373a1be1605746bb"
        },
        "date": 1791874280962,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 405258.08,
            "range": "± 5501.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 27.55,
            "range": "± 0.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 78.75,
            "range": "± 1.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 567.65,
            "range": "± 6.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1016.67,
            "range": "± 15.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1063.82,
            "range": "± 17.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4738648.9,
            "range": "± 49624.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 397.79,
            "range": "± 8.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 457.63,
            "range": "± 5.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10080.58,
            "range": "± 742.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8677.72,
            "range": "± 197.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10556.63,
            "range": "± 146.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 133.11,
            "range": "± 2.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 194.93,
            "range": "± 1.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.76,
            "range": "± 1.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.86,
            "range": "± 1.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.62,
            "range": "± 1.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1118880.98,
            "range": "± 12377.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1976280.3,
            "range": "± 24354.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1704196.3,
            "range": "± 23401.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10855.65,
            "range": "± 106.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4538.54,
            "range": "± 604.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1196.31,
            "range": "± 22.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1222.7,
            "range": "± 20.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 287.08,
            "range": "± 4.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 340.49,
            "range": "± 6.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 713.16,
            "range": "± 10.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 724.46,
            "range": "± 17.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 217.3,
            "range": "± 3.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 304.48,
            "range": "± 10.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 175.68,
            "range": "± 3.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 176.22,
            "range": "± 5.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 212.94,
            "range": "± 3.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 396.58,
            "range": "± 7.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 372.8,
            "range": "± 6.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 424.08,
            "range": "± 5.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 172464.73,
            "range": "± 1420.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 268332.7,
            "range": "± 3066.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 257694.57,
            "range": "± 3288.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 13045628.5,
            "range": "± 129918.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1887.88,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8219.23,
            "range": "± 143.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3008.5,
            "range": "± 43.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10835.62,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9857.92,
            "range": "± 301.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22582.07,
            "range": "± 238.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1800.66,
            "range": "± 30.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 283.02,
            "range": "± 4.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 973504.25,
            "range": "± 9271.66",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "92740516d0689693c0714bee72d729617b19f3e6",
          "message": "Fix bug in constant assignment",
          "timestamp": "2026-10-14T02:51:12+08:00",
          "tree_id": "8cd0f9031dae03d7115b659c09b2533709636cd3",
          "url": "https://github.com/schungx/rhai/commit/92740516d0689693c0714bee72d729617b19f3e6"
        },
        "date": 1791917694476,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 408212.84,
            "range": "± 16685.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.42,
            "range": "± 0.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 79,
            "range": "± 1.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 506.84,
            "range": "± 14.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1013.73,
            "range": "± 23.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1061.02,
            "range": "± 19.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4667915.2,
            "range": "± 67804.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 386.16,
            "range": "± 10.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 456.62,
            "range": "± 6.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10055.12,
            "range": "± 127.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8547.13,
            "range": "± 128.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10648.69,
            "range": "± 101.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 132.23,
            "range": "± 1.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 194.16,
            "range": "± 2.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 85.88,
            "range": "± 5.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.92,
            "range": "± 1.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.37,
            "range": "± 1.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1325507.06,
            "range": "± 35619.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 2171782.8,
            "range": "± 40703.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 2084605.95,
            "range": "± 36527.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 11591.03,
            "range": "± 92.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 5135.59,
            "range": "± 102.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1192.33,
            "range": "± 25.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1251.21,
            "range": "± 27.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 284.62,
            "range": "± 5.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 353.7,
            "range": "± 8.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 715.47,
            "range": "± 10.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 741.34,
            "range": "± 11.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 214.13,
            "range": "± 3.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 299.54,
            "range": "± 2.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 175.44,
            "range": "± 3.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 175.65,
            "range": "± 2.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 214.86,
            "range": "± 3.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 376.14,
            "range": "± 5.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 378.35,
            "range": "± 4.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 418.29,
            "range": "± 8.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 171684.72,
            "range": "± 1964.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 269159.9,
            "range": "± 3405.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 264504.5,
            "range": "± 2815.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12119640.3,
            "range": "± 65519.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1883.45,
            "range": "± 27.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8115.19,
            "range": "± 113.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2850.85,
            "range": "± 95.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10821.78,
            "range": "± 388.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9734.05,
            "range": "± 109.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22351.5,
            "range": "± 366.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1822.63,
            "range": "± 39.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 278.53,
            "range": "± 2.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 986554.2,
            "range": "± 11758.22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "ec774d3027c5a950eea0b7c9d2c4f915adb00003",
          "message": "Fix negative overflow.",
          "timestamp": "2026-10-14T03:03:24+08:00",
          "tree_id": "e9a483b00cecbd681b43148c7e3d32114e37c017",
          "url": "https://github.com/schungx/rhai/commit/ec774d3027c5a950eea0b7c9d2c4f915adb00003"
        },
        "date": 1791918448361,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 394999.36,
            "range": "± 14959.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.63,
            "range": "± 0.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 78.62,
            "range": "± 1.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 529.02,
            "range": "± 8.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1092.46,
            "range": "± 11.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1043.79,
            "range": "± 18.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4565387.4,
            "range": "± 21308.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 417.91,
            "range": "± 5.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 438.44,
            "range": "± 5.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 9925.13,
            "range": "± 199.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8498.61,
            "range": "± 173.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10458.71,
            "range": "± 138.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 132.89,
            "range": "± 6.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 195.6,
            "range": "± 3.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.24,
            "range": "± 1.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.75,
            "range": "± 1.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.24,
            "range": "± 0.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1348523.4,
            "range": "± 24639.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1929739.5,
            "range": "± 17770.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1711790.7,
            "range": "± 47552.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10796.45,
            "range": "± 421.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4559.22,
            "range": "± 79.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1196.55,
            "range": "± 28.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1248.77,
            "range": "± 18.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 285.77,
            "range": "± 14.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 349,
            "range": "± 7.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 702.79,
            "range": "± 48.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 731.57,
            "range": "± 7.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 214.07,
            "range": "± 3.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 301.7,
            "range": "± 14.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 176.9,
            "range": "± 3.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 177.14,
            "range": "± 2.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 213.05,
            "range": "± 3.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 355.14,
            "range": "± 2.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 380.54,
            "range": "± 5.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 421.2,
            "range": "± 6.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 171168.45,
            "range": "± 1417.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 263394.67,
            "range": "± 3238.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 255992.63,
            "range": "± 4010.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12066653.8,
            "range": "± 135870.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1856.84,
            "range": "± 18.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8144.93,
            "range": "± 167.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2934.28,
            "range": "± 28.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11097.36,
            "range": "± 152.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9765.26,
            "range": "± 335.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22440.31,
            "range": "± 427.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1811.6,
            "range": "± 40.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 285.73,
            "range": "± 5.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 978767.5,
            "range": "± 9625.44",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aaf90906bfa7eae090fc236b8572a67528cab3ed",
          "message": "Merge pull request #1189 from yuvalrakavy/fix-native-call-restore-on-unwind\n\nRestore a native call's copied first argument on unwind",
          "timestamp": "2026-10-18T01:44:49+02:00",
          "tree_id": "84e6f22d3d76bda5948f21534079e41e89724625",
          "url": "https://github.com/schungx/rhai/commit/aaf90906bfa7eae090fc236b8572a67528cab3ed"
        },
        "date": 1792315548521,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 317960.75,
            "range": "± 6070.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 22.73,
            "range": "± 0.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 82.07,
            "range": "± 1.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 401.56,
            "range": "± 4.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 814.47,
            "range": "± 10.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 846.04,
            "range": "± 10.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3587868.4,
            "range": "± 21533.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 338.41,
            "range": "± 3.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 366.4,
            "range": "± 5.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8223.38,
            "range": "± 85.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7020.11,
            "range": "± 62.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9192.3,
            "range": "± 147.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 127.51,
            "range": "± 8.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 179.97,
            "range": "± 4.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 74.34,
            "range": "± 2.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 74.82,
            "range": "± 1.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.62,
            "range": "± 0.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1112186.35,
            "range": "± 26637.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1690588.6,
            "range": "± 27239.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1719192.7,
            "range": "± 30962.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9712.25,
            "range": "± 138.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4196.28,
            "range": "± 90.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 967.89,
            "range": "± 8.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 994.06,
            "range": "± 15.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 251.9,
            "range": "± 4.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 275.78,
            "range": "± 3.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 569.62,
            "range": "± 6.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 620.59,
            "range": "± 5.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 190.18,
            "range": "± 3.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 257.72,
            "range": "± 7.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 153.03,
            "range": "± 5.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 155.3,
            "range": "± 6.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 173.67,
            "range": "± 5.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 270.08,
            "range": "± 3.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 289.75,
            "range": "± 4.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 302.21,
            "range": "± 3.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 162550.64,
            "range": "± 2230.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 228587.97,
            "range": "± 2665.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 222816.62,
            "range": "± 3334.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10853315.1,
            "range": "± 111826.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1482.51,
            "range": "± 11.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6619.5,
            "range": "± 74.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2330.48,
            "range": "± 25.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8663.62,
            "range": "± 74.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7785.91,
            "range": "± 65.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17068.51,
            "range": "± 214.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1448.5,
            "range": "± 12.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 255.17,
            "range": "± 6.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 835888.1,
            "range": "± 8933.63",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "d010b5b2ba4a9e3d183f92a0846f8bf55ddd0975",
          "message": "Add CHANGELOG entry and minor fixups.",
          "timestamp": "2026-10-24T09:48:42+08:00",
          "tree_id": "418c766c62a4616b87c23a7803443886eddd6fc2",
          "url": "https://github.com/schungx/rhai/commit/d010b5b2ba4a9e3d183f92a0846f8bf55ddd0975"
        },
        "date": 1792806684363,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 210879.38,
            "range": "± 14366.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.15,
            "range": "± 0.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 37.99,
            "range": "± 0.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 277.35,
            "range": "± 14.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 550.86,
            "range": "± 3.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 580.56,
            "range": "± 90.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2394012.97,
            "range": "± 662571.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 241.97,
            "range": "± 15.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 255.11,
            "range": "± 16.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5454.01,
            "range": "± 125.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4651.51,
            "range": "± 179.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6100.5,
            "range": "± 484.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 82.67,
            "range": "± 4.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 120.68,
            "range": "± 24.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 52.6,
            "range": "± 3.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 52.57,
            "range": "± 1.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 52.54,
            "range": "± 2.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 641257.2,
            "range": "± 5098.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1160141.6,
            "range": "± 110896.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 981303.6,
            "range": "± 19903.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6200.42,
            "range": "± 96.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2560.05,
            "range": "± 34.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 633.32,
            "range": "± 6.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 678.12,
            "range": "± 6.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 159.74,
            "range": "± 1.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 186.94,
            "range": "± 1.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 358.16,
            "range": "± 4.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 377.91,
            "range": "± 3.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 130.45,
            "range": "± 5.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 168.17,
            "range": "± 1.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 95.73,
            "range": "± 1.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 96.9,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 114.81,
            "range": "± 0.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 174.2,
            "range": "± 1.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 187.73,
            "range": "± 1.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 203.3,
            "range": "± 15.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 101389.33,
            "range": "± 6294.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 149870.66,
            "range": "± 95624.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 145148.33,
            "range": "± 2461.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6606195.5,
            "range": "± 151507.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1017.46,
            "range": "± 22.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4474.61,
            "range": "± 208.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1610.04,
            "range": "± 34.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5677.86,
            "range": "± 86.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5174.07,
            "range": "± 50.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12270.15,
            "range": "± 160.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1010.26,
            "range": "± 15.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 169.45,
            "range": "± 1.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 540711.47,
            "range": "± 37871.17",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "9700cb735493b7cf832f68ce47d3330e60e0662f",
          "message": "Add CHANGELOG entry and minor fixups.",
          "timestamp": "2026-10-24T10:35:06+08:00",
          "tree_id": "49056174acbf90276e21b5a8f520daa0824a16eb",
          "url": "https://github.com/schungx/rhai/commit/9700cb735493b7cf832f68ce47d3330e60e0662f"
        },
        "date": 1792831202554,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 214164.91,
            "range": "± 8774.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.91,
            "range": "± 0.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 39.18,
            "range": "± 0.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 254.6,
            "range": "± 4.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 563.89,
            "range": "± 13.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 578.82,
            "range": "± 602.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2386948.2,
            "range": "± 145046.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 231.47,
            "range": "± 2.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 255.09,
            "range": "± 2.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5426.44,
            "range": "± 177.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4706.82,
            "range": "± 220.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 5954.98,
            "range": "± 417.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 85.16,
            "range": "± 39.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 117.57,
            "range": "± 3.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 54.57,
            "range": "± 1.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 56.19,
            "range": "± 4.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 52.94,
            "range": "± 2.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 644060.3,
            "range": "± 6643.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1201759.8,
            "range": "± 171761.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 985832.2,
            "range": "± 9562.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6231.32,
            "range": "± 1774.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2564.33,
            "range": "± 25.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 635.9,
            "range": "± 8.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 693.73,
            "range": "± 58.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 156.84,
            "range": "± 3.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 185.08,
            "range": "± 3.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 367.49,
            "range": "± 2.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 388.89,
            "range": "± 15.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 130.6,
            "range": "± 1.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 182.79,
            "range": "± 7.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 101.58,
            "range": "± 1.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 97.77,
            "range": "± 1.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 114.58,
            "range": "± 0.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 175.49,
            "range": "± 13.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 189.64,
            "range": "± 0.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 198.71,
            "range": "± 1.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 101427.75,
            "range": "± 2219.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 151744.04,
            "range": "± 7802.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 146086.07,
            "range": "± 2027.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6578870.8,
            "range": "± 96055.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1028.2,
            "range": "± 13.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4524.99,
            "range": "± 129.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1608.77,
            "range": "± 65.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5747.83,
            "range": "± 33.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5520.63,
            "range": "± 463.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12934.47,
            "range": "± 383.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1079.39,
            "range": "± 45.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 175.21,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 536255.55,
            "range": "± 19762.48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "04b375adadac216c067d1e45f6c206161d91265b",
          "message": "Enhance error positioning.",
          "timestamp": "2026-10-24T18:08:38+08:00",
          "tree_id": "8b888657a35ba9ec612dce4ec71ccade1eab12dd",
          "url": "https://github.com/schungx/rhai/commit/04b375adadac216c067d1e45f6c206161d91265b"
        },
        "date": 1792836677187,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 224465.76,
            "range": "± 12759.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.31,
            "range": "± 0.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 40.55,
            "range": "± 2.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 285.27,
            "range": "± 11.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 576.74,
            "range": "± 30.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 609.52,
            "range": "± 7.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2545769.75,
            "range": "± 58076.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 245.93,
            "range": "± 5.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 279.45,
            "range": "± 18.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5691.13,
            "range": "± 75.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5003.32,
            "range": "± 74.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6373.71,
            "range": "± 122.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 86.22,
            "range": "± 1.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 123.33,
            "range": "± 2.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 56.08,
            "range": "± 0.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 56.31,
            "range": "± 1.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 55.31,
            "range": "± 0.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 687454.8,
            "range": "± 16187.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1247641.12,
            "range": "± 194068.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1050494.1,
            "range": "± 21020.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6646,
            "range": "± 144.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2863.13,
            "range": "± 164.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 667.56,
            "range": "± 9.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 701.97,
            "range": "± 8.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 168.53,
            "range": "± 5.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 192.85,
            "range": "± 7.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 392.14,
            "range": "± 24.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 406.13,
            "range": "± 8.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 138.51,
            "range": "± 2.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 178.4,
            "range": "± 4.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 101.84,
            "range": "± 1.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 103.92,
            "range": "± 1.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 123.42,
            "range": "± 1.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 182.88,
            "range": "± 4.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 204.1,
            "range": "± 2.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 206.27,
            "range": "± 5.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 108601.91,
            "range": "± 29286.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 161872.4,
            "range": "± 5303.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 156539.12,
            "range": "± 4278.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6922976.6,
            "range": "± 144314.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1131.68,
            "range": "± 35.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4859.94,
            "range": "± 370.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1734.2,
            "range": "± 315.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6065.63,
            "range": "± 115.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5629.32,
            "range": "± 280.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12758.91,
            "range": "± 409.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1110.6,
            "range": "± 22.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 174.94,
            "range": "± 4.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 555165,
            "range": "± 18299.06",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "1ad64266e71deb78fc3f2095e45c741038475c1c",
          "message": "Enhance error positioning.",
          "timestamp": "2026-10-24T18:32:03+08:00",
          "tree_id": "ec895305ce556f161965f8e72724073d2cf1047a",
          "url": "https://github.com/schungx/rhai/commit/1ad64266e71deb78fc3f2095e45c741038475c1c"
        },
        "date": 1792838145255,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 413679.57,
            "range": "± 4881.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.08,
            "range": "± 0.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 78.89,
            "range": "± 0.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 533.45,
            "range": "± 10.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1022.31,
            "range": "± 26.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1059.08,
            "range": "± 10.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4856722.4,
            "range": "± 57972.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 382.6,
            "range": "± 11.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 424.16,
            "range": "± 5.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10004.02,
            "range": "± 128.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8364.34,
            "range": "± 98.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10695.54,
            "range": "± 226.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 129.55,
            "range": "± 2.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 192.46,
            "range": "± 8.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.61,
            "range": "± 0.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.65,
            "range": "± 3.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.09,
            "range": "± 0.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1335497.81,
            "range": "± 19083.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 2293447.05,
            "range": "± 45030.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 2021948.43,
            "range": "± 26429.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 11235.23,
            "range": "± 114.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 5069.6,
            "range": "± 54.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1199.08,
            "range": "± 14.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1241.42,
            "range": "± 15.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 294.81,
            "range": "± 10.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 364.13,
            "range": "± 4.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 725.61,
            "range": "± 22.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 723.37,
            "range": "± 10.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 218.08,
            "range": "± 4.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 299.91,
            "range": "± 17.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 178.35,
            "range": "± 2.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 172.57,
            "range": "± 2.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 206.98,
            "range": "± 2.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 337.75,
            "range": "± 2.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 376.08,
            "range": "± 5.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 392.3,
            "range": "± 9.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 211927.48,
            "range": "± 4749.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 275247.13,
            "range": "± 3859.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 258830.23,
            "range": "± 4589.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11811488.9,
            "range": "± 102247.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1875.26,
            "range": "± 22.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8246.59,
            "range": "± 175.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2948.12,
            "range": "± 158.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10914.52,
            "range": "± 174.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9852.09,
            "range": "± 103.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 21992.15,
            "range": "± 620.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1815.04,
            "range": "± 23.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 280.91,
            "range": "± 9.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 1032634.75,
            "range": "± 16527.44",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "b24799fa0968522bab3fc3431a941f6661268e79",
          "message": "Enhance error positioning.",
          "timestamp": "2026-10-24T18:37:25+08:00",
          "tree_id": "44935650a691f978cef3a29c70b426d6ec4bc611",
          "url": "https://github.com/schungx/rhai/commit/b24799fa0968522bab3fc3431a941f6661268e79"
        },
        "date": 1792838463609,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 305887.44,
            "range": "± 5886.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.98,
            "range": "± 0.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 69.16,
            "range": "± 1.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 426.07,
            "range": "± 5.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 844.19,
            "range": "± 9.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 860.78,
            "range": "± 15.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3754260.2,
            "range": "± 51345.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 344.85,
            "range": "± 3.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 370.76,
            "range": "± 15.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7931.12,
            "range": "± 54.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6791.35,
            "range": "± 41.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9067.87,
            "range": "± 94.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 117.42,
            "range": "± 1.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 168.57,
            "range": "± 2.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.91,
            "range": "± 0.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.92,
            "range": "± 0.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.76,
            "range": "± 1.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1068131.2,
            "range": "± 18606.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1868431.1,
            "range": "± 40399.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1493190.6,
            "range": "± 55607.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9841.76,
            "range": "± 53.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4244.69,
            "range": "± 63.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 959.99,
            "range": "± 11.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 998.26,
            "range": "± 19.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 252.24,
            "range": "± 4.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 288.81,
            "range": "± 2.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 579.33,
            "range": "± 10.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 569.09,
            "range": "± 4.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 191.53,
            "range": "± 4.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 255.61,
            "range": "± 3.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 150.65,
            "range": "± 2.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 149.81,
            "range": "± 2.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 186.55,
            "range": "± 5.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 279.8,
            "range": "± 22.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 320.41,
            "range": "± 6.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 303.31,
            "range": "± 3.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 171521.32,
            "range": "± 3137.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 231182.13,
            "range": "± 4007.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 221614.8,
            "range": "± 5566.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10012540.9,
            "range": "± 578192.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1485.08,
            "range": "± 11.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6578.65,
            "range": "± 58.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2344.36,
            "range": "± 33.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8560.25,
            "range": "± 72.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7826.74,
            "range": "± 126.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 16957.19,
            "range": "± 186.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1431.91,
            "range": "± 13.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 246.47,
            "range": "± 12.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 822986.8,
            "range": "± 22372.58",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4694f377b87af5e391ffeaed483940c9afec827",
          "message": "Merge pull request #1203 from Rockyrok77/decimal-tan-checked\n\nDo not panic when tan of a decimal number overflows",
          "timestamp": "2026-10-29T04:12:19+01:00",
          "tree_id": "cbf76a18babf87a4b9d86b68ac79a5b264e86d93",
          "url": "https://github.com/schungx/rhai/commit/e4694f377b87af5e391ffeaed483940c9afec827"
        },
        "date": 1793243877122,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 404461.75,
            "range": "± 10686.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.35,
            "range": "± 0.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 77.66,
            "range": "± 1.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 533.91,
            "range": "± 10.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1010.04,
            "range": "± 7.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1044.3,
            "range": "± 17.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4429544.25,
            "range": "± 69442.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 401.41,
            "range": "± 7.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 427.6,
            "range": "± 7.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10163.93,
            "range": "± 276.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8556.86,
            "range": "± 178.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10892.24,
            "range": "± 7131.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 152.23,
            "range": "± 3.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 189.05,
            "range": "± 2.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.76,
            "range": "± 1.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.78,
            "range": "± 2.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.73,
            "range": "± 1.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1051713.3,
            "range": "± 12415.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1911982.1,
            "range": "± 23905.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1615427.2,
            "range": "± 19570.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10590.04,
            "range": "± 2859.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4269.54,
            "range": "± 344.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 1251.18,
            "range": "± 29.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 1348.93,
            "range": "± 16.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 297.74,
            "range": "± 7.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 354.96,
            "range": "± 7.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 725.63,
            "range": "± 17.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 722.07,
            "range": "± 21.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 214.6,
            "range": "± 3.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 286.65,
            "range": "± 3.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 166.83,
            "range": "± 2.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 168.4,
            "range": "± 2.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 211.91,
            "range": "± 2.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 318.85,
            "range": "± 6.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 353.14,
            "range": "± 3.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 374.73,
            "range": "± 7.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 167709.26,
            "range": "± 3279.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 290633.53,
            "range": "± 3098.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 280782.47,
            "range": "± 8695.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11692845.1,
            "range": "± 103446.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1877.98,
            "range": "± 122.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8072.85,
            "range": "± 227.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2940.5,
            "range": "± 40.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10836.66,
            "range": "± 184.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9859.64,
            "range": "± 169.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22433.86,
            "range": "± 659.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1781.92,
            "range": "± 34.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 277.84,
            "range": "± 4.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 932756.5,
            "range": "± 18397.29",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "cafa2ca4f4830f784a25f5c9a23dcfee6010855b",
          "message": "Optimize map literals.",
          "timestamp": "2026-10-29T12:48:14+08:00",
          "tree_id": "8ed47bccecf943f73b5060b4bbd83f655a617f3a",
          "url": "https://github.com/schungx/rhai/commit/cafa2ca4f4830f784a25f5c9a23dcfee6010855b"
        },
        "date": 1793249744972,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 313372.03,
            "range": "± 5931.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.52,
            "range": "± 0.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 77.1,
            "range": "± 1.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 380.68,
            "range": "± 7.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 884.96,
            "range": "± 10.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 911.1,
            "range": "± 13.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3758533.4,
            "range": "± 37248.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 346.12,
            "range": "± 5.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 372.69,
            "range": "± 8.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8003.99,
            "range": "± 86.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6905.99,
            "range": "± 100.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9148.96,
            "range": "± 116.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 127.52,
            "range": "± 1.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 170.74,
            "range": "± 3.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 74.77,
            "range": "± 1.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 74.7,
            "range": "± 1.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 74.4,
            "range": "± 1.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 994453.5,
            "range": "± 23486.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1623817.4,
            "range": "± 59136.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1396929.7,
            "range": "± 12393.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9273.25,
            "range": "± 79.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3875.22,
            "range": "± 40.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 667.2,
            "range": "± 10.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 694.8,
            "range": "± 12.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 218.95,
            "range": "± 4.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 259.56,
            "range": "± 3.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 553.18,
            "range": "± 18.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 585.24,
            "range": "± 7.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 194.26,
            "range": "± 3.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 252.05,
            "range": "± 4.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 154.03,
            "range": "± 4.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 152.39,
            "range": "± 2.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 170.89,
            "range": "± 4.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 239.03,
            "range": "± 3.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 279.73,
            "range": "± 4.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 273.75,
            "range": "± 4.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 164109.3,
            "range": "± 2608.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 237777.93,
            "range": "± 4127.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 229542.32,
            "range": "± 4877.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9915957.5,
            "range": "± 36299.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1496.87,
            "range": "± 17.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6690.14,
            "range": "± 81.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2466.08,
            "range": "± 34.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8707.32,
            "range": "± 117.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7899.11,
            "range": "± 167.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17886.01,
            "range": "± 322.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1414.04,
            "range": "± 18.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 239.68,
            "range": "± 6.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 813463.2,
            "range": "± 4996.68",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "20fc29fc8a7eaa3da45737cd8aaadd8f342a1e04",
          "message": "Optimize map literals.",
          "timestamp": "2026-10-29T15:20:42+08:00",
          "tree_id": "df790434f6ca64bcfdf82f5e43d473e6ef0489a2",
          "url": "https://github.com/schungx/rhai/commit/20fc29fc8a7eaa3da45737cd8aaadd8f342a1e04"
        },
        "date": 1793258932952,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 405892.66,
            "range": "± 12114.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 26.61,
            "range": "± 10.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 81.5,
            "range": "± 1.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 504.07,
            "range": "± 12.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1121.39,
            "range": "± 31.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1164.08,
            "range": "± 26.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4733298.5,
            "range": "± 35218.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 454.98,
            "range": "± 7.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 504.61,
            "range": "± 7.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10495.45,
            "range": "± 83.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 9041.87,
            "range": "± 106.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 11849.3,
            "range": "± 95.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 152.58,
            "range": "± 2.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 219.03,
            "range": "± 3.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 96.96,
            "range": "± 1.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 96.77,
            "range": "± 1.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 96.82,
            "range": "± 1.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1273320.4,
            "range": "± 61576.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 2086866.9,
            "range": "± 28943.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1798399.7,
            "range": "± 18659.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 11865.35,
            "range": "± 139.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4944.83,
            "range": "± 76.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 883.14,
            "range": "± 9.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 945.1,
            "range": "± 19.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 280.83,
            "range": "± 13.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 320.55,
            "range": "± 7.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 712.26,
            "range": "± 9.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 763.43,
            "range": "± 24.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 250.07,
            "range": "± 5.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 323.7,
            "range": "± 4.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 196.92,
            "range": "± 5.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 198.11,
            "range": "± 5.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 225.26,
            "range": "± 2.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 311.01,
            "range": "± 5.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 374.01,
            "range": "± 7.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 401.16,
            "range": "± 5.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 205037,
            "range": "± 2285.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 307155.83,
            "range": "± 4764.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 303091.17,
            "range": "± 51820.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 12748066.7,
            "range": "± 44772.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1914.82,
            "range": "± 15.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8397.66,
            "range": "± 114.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 3070.6,
            "range": "± 40.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10945.45,
            "range": "± 204.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9905.8,
            "range": "± 112.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22049.28,
            "range": "± 453.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1852.82,
            "range": "± 24.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 303.09,
            "range": "± 4.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 1052396.8,
            "range": "± 10550.94",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "c8d99c680e8a4c06cb833b1ebcc751dbe7276d76",
          "message": "Optimize map literals.",
          "timestamp": "2026-10-29T19:28:30+08:00",
          "tree_id": "b0cc6f0ea8b26a911da364ae150818a7b2514217",
          "url": "https://github.com/schungx/rhai/commit/c8d99c680e8a4c06cb833b1ebcc751dbe7276d76"
        },
        "date": 1793273518809,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 396482.45,
            "range": "± 14988.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.4,
            "range": "± 0.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 77.5,
            "range": "± 1.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 507.49,
            "range": "± 20.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 973.77,
            "range": "± 324.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1002.31,
            "range": "± 16.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4249795.05,
            "range": "± 47399.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 383.57,
            "range": "± 7.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 418.51,
            "range": "± 9.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10172.67,
            "range": "± 179.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8474.58,
            "range": "± 126.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10769.69,
            "range": "± 205.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 133.45,
            "range": "± 6.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 193.04,
            "range": "± 2.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.44,
            "range": "± 1.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.36,
            "range": "± 1.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.87,
            "range": "± 0.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1362610.77,
            "range": "± 51195.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1934948.9,
            "range": "± 40551.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1697161.8,
            "range": "± 41074.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10504.34,
            "range": "± 167.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4328.9,
            "range": "± 160.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 792.95,
            "range": "± 25.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 873.84,
            "range": "± 19.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 245.85,
            "range": "± 5.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 316.5,
            "range": "± 15.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 692.27,
            "range": "± 18.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 740.14,
            "range": "± 12.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 218.43,
            "range": "± 4.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 288.83,
            "range": "± 4.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 171.39,
            "range": "± 3.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 164.91,
            "range": "± 2.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 211.08,
            "range": "± 5.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 324.51,
            "range": "± 3.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 359.21,
            "range": "± 9.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 382.5,
            "range": "± 11.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 169719,
            "range": "± 2206.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 263833.3,
            "range": "± 5527.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 258909.4,
            "range": "± 5098.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11529700.5,
            "range": "± 178122.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1922.74,
            "range": "± 36.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8328.4,
            "range": "± 208.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2753.09,
            "range": "± 61.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10787.04,
            "range": "± 176.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9789.39,
            "range": "± 274.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22989.26,
            "range": "± 244.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1800.07,
            "range": "± 31.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 290.21,
            "range": "± 3.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 897531.05,
            "range": "± 31536.64",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "22781630fd72dbaca215498a56c5ddb5260732e8",
          "message": "Update CHANGELOG.",
          "timestamp": "2026-10-30T14:04:30+08:00",
          "tree_id": "7d8c2e5e5e93577d7604369dbbdfaa6bdb8f400d",
          "url": "https://github.com/schungx/rhai/commit/22781630fd72dbaca215498a56c5ddb5260732e8"
        },
        "date": 1793340570424,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 228392.43,
            "range": "± 77677.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 12.95,
            "range": "± 1.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 42.77,
            "range": "± 0.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 292.39,
            "range": "± 8.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 605.45,
            "range": "± 12.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 624.84,
            "range": "± 55.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2540198.2,
            "range": "± 1706618.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 248.14,
            "range": "± 9.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 272.25,
            "range": "± 4.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5703.17,
            "range": "± 84.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4983.22,
            "range": "± 112.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6395.42,
            "range": "± 186.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 87.71,
            "range": "± 14.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 126.68,
            "range": "± 4.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 55.43,
            "range": "± 1.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 55.35,
            "range": "± 1.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 55.05,
            "range": "± 1.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 690697.55,
            "range": "± 171289.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1263591.88,
            "range": "± 97186",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1065728.7,
            "range": "± 46210.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6499.58,
            "range": "± 100.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2645.86,
            "range": "± 148.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 452.08,
            "range": "± 13.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 471.91,
            "range": "± 8.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 144.13,
            "range": "± 7.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 175.82,
            "range": "± 8.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 386.46,
            "range": "± 20.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 404.63,
            "range": "± 14.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 140.02,
            "range": "± 4.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 184.09,
            "range": "± 9.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 103.34,
            "range": "± 6.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 105.23,
            "range": "± 2.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 124.38,
            "range": "± 12.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 172.26,
            "range": "± 3.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 199.32,
            "range": "± 3.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 196.06,
            "range": "± 4.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 113090.46,
            "range": "± 2740.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 162334.28,
            "range": "± 4285.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 155181.4,
            "range": "± 4201.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6971240.95,
            "range": "± 212468.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1154.05,
            "range": "± 68.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4953.77,
            "range": "± 144.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1670.57,
            "range": "± 56.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6294.79,
            "range": "± 188.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5704.38,
            "range": "± 108.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 13495.07,
            "range": "± 541.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1125.4,
            "range": "± 925.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 176.49,
            "range": "± 3.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 567527.15,
            "range": "± 14277.32",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "b333d1efca25ea27bf7bdb8bc231929a1864d31c",
          "message": "Use Expr::from_dynamic instead of just Expr::DynamicConstant.",
          "timestamp": "2026-10-30T14:30:11+08:00",
          "tree_id": "1e3e84618bac20fb4f0b8278e2c6ffabe0314196",
          "url": "https://github.com/schungx/rhai/commit/b333d1efca25ea27bf7bdb8bc231929a1864d31c"
        },
        "date": 1793342076127,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 326343.21,
            "range": "± 22287.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 16.84,
            "range": "± 2.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 52.61,
            "range": "± 3.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 364.99,
            "range": "± 13.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 797.57,
            "range": "± 73.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 819.14,
            "range": "± 56.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3176626.6,
            "range": "± 204981.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 310.92,
            "range": "± 33.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 339.4,
            "range": "± 29.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8004.3,
            "range": "± 369.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6868.55,
            "range": "± 342.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8045.17,
            "range": "± 743.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 111.63,
            "range": "± 10.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 160.84,
            "range": "± 22.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.37,
            "range": "± 8.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 71.35,
            "range": "± 6.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 71.24,
            "range": "± 5.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 927711.2,
            "range": "± 100668.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1611623.7,
            "range": "± 116753.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1377022,
            "range": "± 36496.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 8367.64,
            "range": "± 669.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3463.62,
            "range": "± 335.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 628.93,
            "range": "± 39.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 675.1,
            "range": "± 75.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 191.55,
            "range": "± 13.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 220.23,
            "range": "± 24.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 518.32,
            "range": "± 41.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 525.37,
            "range": "± 31.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 174.36,
            "range": "± 2.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 228.33,
            "range": "± 20.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 131.92,
            "range": "± 12.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 131.16,
            "range": "± 10.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 148.76,
            "range": "± 10.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 218.26,
            "range": "± 12.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 235.77,
            "range": "± 19.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 254.58,
            "range": "± 24.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 139470.57,
            "range": "± 7723.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 200419.84,
            "range": "± 19480.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 193304.5,
            "range": "± 8431.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 8889288.8,
            "range": "± 306533.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1537.92,
            "range": "± 103.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6690.29,
            "range": "± 319.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2253.26,
            "range": "± 137.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8376.31,
            "range": "± 772.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7758.4,
            "range": "± 519.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 18342,
            "range": "± 595.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1491.49,
            "range": "± 96.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 239.58,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 691469.3,
            "range": "± 57664.74",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7d67b9c209d883dc95da704303e452d0c877a12",
          "message": "Merge pull request #1211 from yuvalrakavy/module-call-fn-cache\n\nGive a call into a module its own function resolution cache",
          "timestamp": "2026-11-07T11:48:57+08:00",
          "tree_id": "07745f32eb37cdfdf47b3b9d56c385b214215338",
          "url": "https://github.com/schungx/rhai/commit/c7d67b9c209d883dc95da704303e452d0c877a12"
        },
        "date": 1794023630506,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 411959.84,
            "range": "± 12942.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.06,
            "range": "± 0.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 77.9,
            "range": "± 0.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 540.44,
            "range": "± 12.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 965.82,
            "range": "± 21.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1031.19,
            "range": "± 20.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4401241.1,
            "range": "± 49355.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 381.61,
            "range": "± 34.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 413.68,
            "range": "± 11.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10062.43,
            "range": "± 240.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8508.61,
            "range": "± 187.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10695.1,
            "range": "± 377.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 129.65,
            "range": "± 1.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 188.73,
            "range": "± 2.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.07,
            "range": "± 1.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.27,
            "range": "± 20.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 83.69,
            "range": "± 1.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1337101.27,
            "range": "± 26894.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1940683.3,
            "range": "± 23756.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1646208.4,
            "range": "± 30483.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10457.29,
            "range": "± 343.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4287.01,
            "range": "± 87.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 779.82,
            "range": "± 11.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 863.39,
            "range": "± 14.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 244.92,
            "range": "± 4.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 306.03,
            "range": "± 3.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 671.89,
            "range": "± 15.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 714.41,
            "range": "± 9.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 214.31,
            "range": "± 4.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 285.6,
            "range": "± 3.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 165.77,
            "range": "± 2.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 166.59,
            "range": "± 5.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 207.8,
            "range": "± 1.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 312.45,
            "range": "± 4.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 359.19,
            "range": "± 4.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 370.09,
            "range": "± 6.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 168507.48,
            "range": "± 1793.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 262689.18,
            "range": "± 3286.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 257859.02,
            "range": "± 2288.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11714581.9,
            "range": "± 78396.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1884.94,
            "range": "± 22.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8133.01,
            "range": "± 118.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2730.36,
            "range": "± 42.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10510.71,
            "range": "± 165.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9771.38,
            "range": "± 202.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22131.56,
            "range": "± 473.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1766.94,
            "range": "± 43.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 290.2,
            "range": "± 4.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 895853.4,
            "range": "± 16752.69",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "b1052e48e8d694e0505999c07b8b3c598fea1bc3",
          "message": "Add iter_functions to Grain.",
          "timestamp": "2026-11-08T10:44:14+08:00",
          "tree_id": "3ec8b1a388be7b55b63b8569487e6a01fc0c8fbd",
          "url": "https://github.com/schungx/rhai/commit/b1052e48e8d694e0505999c07b8b3c598fea1bc3"
        },
        "date": 1794106078663,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 318473.75,
            "range": "± 12592.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.47,
            "range": "± 0.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 71.44,
            "range": "± 1.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 382.45,
            "range": "± 5.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 843.94,
            "range": "± 13.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 869.76,
            "range": "± 8.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3592655.7,
            "range": "± 43769.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 358.84,
            "range": "± 5.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 384.29,
            "range": "± 6.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7978.03,
            "range": "± 110.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6885.25,
            "range": "± 88.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9223.94,
            "range": "± 1893.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 117.26,
            "range": "± 1.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 169.09,
            "range": "± 2.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 74.19,
            "range": "± 0.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 74.59,
            "range": "± 1.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 74.03,
            "range": "± 2.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 983151.6,
            "range": "± 31468.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1610438.48,
            "range": "± 92174.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1398206.5,
            "range": "± 17866.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9190.67,
            "range": "± 129.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3756.6,
            "range": "± 50.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 662.92,
            "range": "± 11.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 701.91,
            "range": "± 6.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 217.94,
            "range": "± 2.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 256.35,
            "range": "± 3.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 560.56,
            "range": "± 22.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 574.03,
            "range": "± 5.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 187.99,
            "range": "± 4.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 250.36,
            "range": "± 3.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 154.14,
            "range": "± 10.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 154.59,
            "range": "± 4.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 185.34,
            "range": "± 6.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 246.51,
            "range": "± 4.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 291.4,
            "range": "± 13.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 276.1,
            "range": "± 6.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 156375.88,
            "range": "± 2150.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 227216.27,
            "range": "± 3592.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 215762.5,
            "range": "± 3284.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9812017.3,
            "range": "± 100301.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1523.37,
            "range": "± 12.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6555.53,
            "range": "± 132.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2261.71,
            "range": "± 26.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8624.64,
            "range": "± 87.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7848.34,
            "range": "± 106.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17189.55,
            "range": "± 265.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1452.39,
            "range": "± 12.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 244.65,
            "range": "± 3.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 781817.9,
            "range": "± 12162.12",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "126fc6763a1a4f311055482903f3522af37a5ea8",
          "message": "Add iter_functions to Grain.",
          "timestamp": "2026-11-08T10:51:22+08:00",
          "tree_id": "06641a240595662ab2e8f9e59a5d80a3599625f3",
          "url": "https://github.com/schungx/rhai/commit/126fc6763a1a4f311055482903f3522af37a5ea8"
        },
        "date": 1794106509190,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 405806.09,
            "range": "± 8864.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.34,
            "range": "± 0.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 80.22,
            "range": "± 1.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 537.43,
            "range": "± 11.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 980.32,
            "range": "± 26.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1056.62,
            "range": "± 25.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4499072.4,
            "range": "± 71917.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 383.36,
            "range": "± 7.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 446.3,
            "range": "± 10.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10230.54,
            "range": "± 336.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8642.35,
            "range": "± 183.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10761.93,
            "range": "± 367.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 130.48,
            "range": "± 2.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 189.5,
            "range": "± 6.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.38,
            "range": "± 1.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.35,
            "range": "± 1.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.3,
            "range": "± 0.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1077847.5,
            "range": "± 26395.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 2068945.65,
            "range": "± 33350.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1633842.45,
            "range": "± 25746.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10445.9,
            "range": "± 266.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4242.86,
            "range": "± 176.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 815.64,
            "range": "± 31.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 886.98,
            "range": "± 32.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 253.91,
            "range": "± 5.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 294.01,
            "range": "± 7.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 692.52,
            "range": "± 13.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 709.71,
            "range": "± 17.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 217.92,
            "range": "± 6.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 292.79,
            "range": "± 6.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 172.79,
            "range": "± 3.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 166.46,
            "range": "± 3.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 201.63,
            "range": "± 3.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 326.46,
            "range": "± 8.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 350.43,
            "range": "± 3.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 368.52,
            "range": "± 6.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 172291.57,
            "range": "± 2956.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 257439.05,
            "range": "± 4085.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 250868.67,
            "range": "± 5995.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11754282.3,
            "range": "± 172500.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1882.06,
            "range": "± 43.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8148.72,
            "range": "± 220.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2677.33,
            "range": "± 53.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10818.3,
            "range": "± 250.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9873.94,
            "range": "± 507.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22129.33,
            "range": "± 309.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1794.77,
            "range": "± 25.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 293.07,
            "range": "± 7.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 898195.4,
            "range": "± 23523.42",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "e5a406ba2908b04d454579f7e431f5bd21eda25d",
          "message": "Add iter_functions to Grain.",
          "timestamp": "2026-11-09T14:34:50+08:00",
          "tree_id": "ce2bd2b5d4994fa5fee85a488a28706aade6551d",
          "url": "https://github.com/schungx/rhai/commit/e5a406ba2908b04d454579f7e431f5bd21eda25d"
        },
        "date": 1794206339656,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 396283.82,
            "range": "± 7190.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.16,
            "range": "± 0.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 79.01,
            "range": "± 2.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 550.63,
            "range": "± 6.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 995.74,
            "range": "± 17.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1051.02,
            "range": "± 21.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4558113.1,
            "range": "± 77106.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 410.75,
            "range": "± 13.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 443.56,
            "range": "± 7.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 9996.97,
            "range": "± 172.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8657.51,
            "range": "± 228.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10624.09,
            "range": "± 195.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 129.92,
            "range": "± 2.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 190.23,
            "range": "± 1.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.3,
            "range": "± 2.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.26,
            "range": "± 1.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.05,
            "range": "± 0.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1083610.35,
            "range": "± 9562.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1928631.4,
            "range": "± 24073.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1692302.1,
            "range": "± 27713.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10373.42,
            "range": "± 91.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4435.19,
            "range": "± 92.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 820.17,
            "range": "± 21.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 905.77,
            "range": "± 17.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 251.81,
            "range": "± 4.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 305.42,
            "range": "± 6.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 690.97,
            "range": "± 15.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 719.28,
            "range": "± 13.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 218.6,
            "range": "± 3.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 288.91,
            "range": "± 4.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 170.22,
            "range": "± 3.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 169.57,
            "range": "± 3.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 211.41,
            "range": "± 3.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 332.92,
            "range": "± 2.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 367.1,
            "range": "± 5.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 360.62,
            "range": "± 4.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 178850.6,
            "range": "± 2147.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 270375.37,
            "range": "± 5205.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 264548.6,
            "range": "± 5938.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11780143.7,
            "range": "± 138428.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1911.55,
            "range": "± 49.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8163.97,
            "range": "± 164.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2778.47,
            "range": "± 56.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10977.19,
            "range": "± 194.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9805.33,
            "range": "± 323.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22047.24,
            "range": "± 332.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1758.92,
            "range": "± 37.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 279.51,
            "range": "± 6.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 898295.8,
            "range": "± 17530.48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "6c1edd95228ef702dd7936c25c1e04be5fb4d839",
          "message": "Add iter_functions to Grain.",
          "timestamp": "2026-11-09T22:32:47+08:00",
          "tree_id": "671995db214718154e3d89249ea914c76dd49512",
          "url": "https://github.com/schungx/rhai/commit/6c1edd95228ef702dd7936c25c1e04be5fb4d839"
        },
        "date": 1794235201984,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 228124.79,
            "range": "± 13848.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.51,
            "range": "± 0.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 38.51,
            "range": "± 0.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 268.52,
            "range": "± 25.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 609.03,
            "range": "± 46.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 635.57,
            "range": "± 34.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2408010.28,
            "range": "± 353692.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 247.83,
            "range": "± 16.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 276.71,
            "range": "± 49.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5703.43,
            "range": "± 629.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5006.66,
            "range": "± 335.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6342.08,
            "range": "± 348.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 86.74,
            "range": "± 1.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 122.43,
            "range": "± 2.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 56.77,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 55.95,
            "range": "± 0.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 55.91,
            "range": "± 2.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 709181.7,
            "range": "± 31036.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1211559.6,
            "range": "± 111962.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1025306.9,
            "range": "± 80634.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6601.56,
            "range": "± 496.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2683.76,
            "range": "± 61.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 443.51,
            "range": "± 16.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 459.54,
            "range": "± 15.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 150.08,
            "range": "± 9.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 171.49,
            "range": "± 5.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 360.78,
            "range": "± 33.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 402.88,
            "range": "± 25.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 138.42,
            "range": "± 6.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 178.8,
            "range": "± 7.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 100.12,
            "range": "± 5.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 99.85,
            "range": "± 14.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 120.5,
            "range": "± 7.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 163.99,
            "range": "± 13.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 193.38,
            "range": "± 12.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 201.24,
            "range": "± 9.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 108328.69,
            "range": "± 7593.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 154247.2,
            "range": "± 8177",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 145391.9,
            "range": "± 12462.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6780929.1,
            "range": "± 507346.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1100.6,
            "range": "± 94.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4771.53,
            "range": "± 367.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1638.4,
            "range": "± 64.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6106.98,
            "range": "± 275.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5539.88,
            "range": "± 419.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 13034.36,
            "range": "± 987.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1086.04,
            "range": "± 89.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 182.32,
            "range": "± 11.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 534829.84,
            "range": "± 40929.63",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "ef1213b03776f26889a492fb08af147d72f34bed",
          "message": "Add iter_functions to Grain.",
          "timestamp": "2026-11-17T11:42:04+08:00",
          "tree_id": "95f6945c823453deb61e96d8b1c275e81e9e73e1",
          "url": "https://github.com/schungx/rhai/commit/ef1213b03776f26889a492fb08af147d72f34bed"
        },
        "date": 1794887152239,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 325737.91,
            "range": "± 16588.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.72,
            "range": "± 0.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 66.37,
            "range": "± 1.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 394.97,
            "range": "± 5.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 832.67,
            "range": "± 13.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 858.26,
            "range": "± 11.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3532589.3,
            "range": "± 44655.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 346.91,
            "range": "± 6.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 368.51,
            "range": "± 5.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8030.09,
            "range": "± 176.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6958.2,
            "range": "± 73.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9157.8,
            "range": "± 81.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 119.55,
            "range": "± 2.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 171.07,
            "range": "± 2.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.41,
            "range": "± 1.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.48,
            "range": "± 1.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.39,
            "range": "± 1.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 987561.8,
            "range": "± 27848.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1630759.48,
            "range": "± 15558.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1398913.2,
            "range": "± 13817.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9164.51,
            "range": "± 70.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3728.71,
            "range": "± 155.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 651.84,
            "range": "± 12.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 688.33,
            "range": "± 9.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 228.45,
            "range": "± 2.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 256.33,
            "range": "± 3.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 562.09,
            "range": "± 10.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 583.4,
            "range": "± 10.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 190.69,
            "range": "± 4.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 252.61,
            "range": "± 3.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 156.13,
            "range": "± 2.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 152.09,
            "range": "± 2.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 173.53,
            "range": "± 40.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 254.68,
            "range": "± 4.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 293.06,
            "range": "± 6.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 291.56,
            "range": "± 4.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 153936.87,
            "range": "± 16250.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 222823.73,
            "range": "± 2376.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 214477.83,
            "range": "± 3226.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10089867.3,
            "range": "± 152394.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1517.99,
            "range": "± 12.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6747.55,
            "range": "± 107.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2314.53,
            "range": "± 29.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8664.79,
            "range": "± 434.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8053.71,
            "range": "± 91.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17392.98,
            "range": "± 209.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1494,
            "range": "± 12.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 241.99,
            "range": "± 6.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 786406.1,
            "range": "± 5557.81",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "7219e3d6aea2192ac9d73330f8053b70bc161d5d",
          "message": "Add iter_functions to Grain.",
          "timestamp": "2026-11-17T12:27:05+08:00",
          "tree_id": "02b9e2123b5619be16316e2f66e0e26e1aaf7dc3",
          "url": "https://github.com/schungx/rhai/commit/7219e3d6aea2192ac9d73330f8053b70bc161d5d"
        },
        "date": 1794889820311,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 274006.45,
            "range": "± 7578.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 16,
            "range": "± 0.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 53.82,
            "range": "± 1.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 319.26,
            "range": "± 5.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 712.7,
            "range": "± 15.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 732.35,
            "range": "± 13.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2831210.7,
            "range": "± 31898.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 277.79,
            "range": "± 3.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 299.67,
            "range": "± 5.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7150.6,
            "range": "± 56.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6194.62,
            "range": "± 85.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 7392.05,
            "range": "± 75.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 100.66,
            "range": "± 0.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 145.01,
            "range": "± 1.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 64.09,
            "range": "± 0.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 63.97,
            "range": "± 1.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 63.98,
            "range": "± 0.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 849050,
            "range": "± 12923.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1454123.3,
            "range": "± 12973.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1248923.7,
            "range": "± 14902.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 7555.56,
            "range": "± 51.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3158.51,
            "range": "± 41.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 558.25,
            "range": "± 7.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 593.88,
            "range": "± 9.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 172.52,
            "range": "± 4.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 196.07,
            "range": "± 2.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 440.6,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 469.04,
            "range": "± 5.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 158.1,
            "range": "± 1.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 205.45,
            "range": "± 5.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 118.25,
            "range": "± 1.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 118.66,
            "range": "± 38.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 131.62,
            "range": "± 1.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 191.51,
            "range": "± 3.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 208.68,
            "range": "± 2.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 219.89,
            "range": "± 2.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 126606,
            "range": "± 1511.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 183917.86,
            "range": "± 2119.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 178622.33,
            "range": "± 2454.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 7565388.5,
            "range": "± 71870.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1369.78,
            "range": "± 21.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5908.71,
            "range": "± 82.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1985.44,
            "range": "± 15.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 7648.07,
            "range": "± 132.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 6992.47,
            "range": "± 82.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 16117.34,
            "range": "± 178.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1316.32,
            "range": "± 27.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 207.42,
            "range": "± 1.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 627150.45,
            "range": "± 10887.25",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3601974efabd815e13a2824856687a793f5474ab",
          "message": "Merge pull request #1212 from schungx/master\n\nAdd iter_functions to Grain",
          "timestamp": "2026-11-19T20:56:02+08:00",
          "tree_id": "8d2b215af4ec6cd9619e46d5dd9c91d1346dbf06",
          "url": "https://github.com/schungx/rhai/commit/3601974efabd815e13a2824856687a793f5474ab"
        },
        "date": 1795095188607,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 220655.41,
            "range": "± 7117.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 15.18,
            "range": "± 0.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 33.56,
            "range": "± 0.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 232.95,
            "range": "± 16.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 536.82,
            "range": "± 9.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 559.43,
            "range": "± 5.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2318168.8,
            "range": "± 39016.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 228,
            "range": "± 1.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 244.96,
            "range": "± 1.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5282.53,
            "range": "± 98.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4457.15,
            "range": "± 22.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 5741.21,
            "range": "± 31.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 82.74,
            "range": "± 4.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 116.33,
            "range": "± 1.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 51.45,
            "range": "± 0.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 51.64,
            "range": "± 1.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 51.21,
            "range": "± 0.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 676219.5,
            "range": "± 6577.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1122070.9,
            "range": "± 57920.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1080499.3,
            "range": "± 84995.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6114.31,
            "range": "± 41.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2593.27,
            "range": "± 43.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 392.3,
            "range": "± 4.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 412.2,
            "range": "± 4.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 129.7,
            "range": "± 1.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 153.06,
            "range": "± 3.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 342.67,
            "range": "± 3.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 346.61,
            "range": "± 6.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 132.25,
            "range": "± 1.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 169.89,
            "range": "± 1.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 97.28,
            "range": "± 2.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 95.09,
            "range": "± 0.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 110.54,
            "range": "± 1.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 158.8,
            "range": "± 4.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 184.74,
            "range": "± 4.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 189.57,
            "range": "± 12.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 100922.36,
            "range": "± 1686.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 148634.33,
            "range": "± 3207.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 145381.85,
            "range": "± 2617.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6345061.7,
            "range": "± 71500.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1057.97,
            "range": "± 18.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4309.08,
            "range": "± 63.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1453.35,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5579.83,
            "range": "± 80.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5089.85,
            "range": "± 53.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12008.34,
            "range": "± 135.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1026.16,
            "range": "± 23.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 165.14,
            "range": "± 1.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 510932.3,
            "range": "± 7174.02",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "0dc3795f6dc41fb35de9f9aafc51a316fcafe5ee",
          "message": "Fix test outputs and warnings.",
          "timestamp": "2026-11-20T21:03:26+08:00",
          "tree_id": "80277b484fd2462a7aa3fb16ea9f440f8ce09974",
          "url": "https://github.com/schungx/rhai/commit/0dc3795f6dc41fb35de9f9aafc51a316fcafe5ee"
        },
        "date": 1795180009815,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 320829.08,
            "range": "± 4063.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.77,
            "range": "± 0.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 59.07,
            "range": "± 1.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 396.75,
            "range": "± 7.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 806.87,
            "range": "± 13.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 828.25,
            "range": "± 16.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3481982.5,
            "range": "± 23286.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 328.78,
            "range": "± 3.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 358.54,
            "range": "± 4.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7800.88,
            "range": "± 73.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6688.75,
            "range": "± 66.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8837.33,
            "range": "± 78.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 117.65,
            "range": "± 2.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 171.22,
            "range": "± 2.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.78,
            "range": "± 1.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 74.34,
            "range": "± 2.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.31,
            "range": "± 1.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1001957.05,
            "range": "± 20758.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1586217.1,
            "range": "± 23746.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1397679.6,
            "range": "± 16937.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9144.85,
            "range": "± 75.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3700.03,
            "range": "± 38.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 632.82,
            "range": "± 10.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 661.5,
            "range": "± 10.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 230,
            "range": "± 8.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 266.78,
            "range": "± 7.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 529.2,
            "range": "± 5.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 578.46,
            "range": "± 13.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 203.5,
            "range": "± 7.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 273.88,
            "range": "± 6.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 151.89,
            "range": "± 6.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 155.12,
            "range": "± 6.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 168.9,
            "range": "± 3.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 250.22,
            "range": "± 4.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 276.26,
            "range": "± 4.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 283.14,
            "range": "± 6.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 156946.9,
            "range": "± 1817.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 223791.37,
            "range": "± 2419.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 217152.65,
            "range": "± 8505.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9563009.1,
            "range": "± 77905.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1505.27,
            "range": "± 27.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6359.07,
            "range": "± 130.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2186.47,
            "range": "± 30.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8281.5,
            "range": "± 63.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7502.47,
            "range": "± 63.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 16972.85,
            "range": "± 152.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1404.38,
            "range": "± 13.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 246.15,
            "range": "± 7.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 785670.45,
            "range": "± 8818.18",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e458dcaa776dbcf744743ce840587b1cad23394c",
          "message": "Merge pull request #1222 from Rockyrok77/json-shared-loop\n\nStop to_json and Dynamic serialization at shared reference loops",
          "timestamp": "2026-11-22T07:44:48+08:00",
          "tree_id": "81959f7eef9610432c2ae46b65e1a3b5acd83050",
          "url": "https://github.com/schungx/rhai/commit/e458dcaa776dbcf744743ce840587b1cad23394c"
        },
        "date": 1795309198484,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 220443.4,
            "range": "± 12357.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 16.98,
            "range": "± 0.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 35.4,
            "range": "± 1.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 232.61,
            "range": "± 10.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 548.03,
            "range": "± 715.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 569.06,
            "range": "± 10.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2524342,
            "range": "± 181225.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 227.47,
            "range": "± 2.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 253.59,
            "range": "± 4.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5614.53,
            "range": "± 375.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4876.56,
            "range": "± 114.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6279.31,
            "range": "± 193.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 85.52,
            "range": "± 6.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 117.56,
            "range": "± 1.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 55.69,
            "range": "± 51.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 52.78,
            "range": "± 1.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 53.35,
            "range": "± 2.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 675057.5,
            "range": "± 8565.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1173054.8,
            "range": "± 59697.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1062105.29,
            "range": "± 61193.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6269.5,
            "range": "± 252.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2568.66,
            "range": "± 104.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 390.45,
            "range": "± 15.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 421.8,
            "range": "± 604.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 133.93,
            "range": "± 7.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 159.08,
            "range": "± 7.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 334.83,
            "range": "± 16.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 373.15,
            "range": "± 9.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 137.62,
            "range": "± 10.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 169.87,
            "range": "± 1.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 98.34,
            "range": "± 8.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 94.63,
            "range": "± 2.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 111.78,
            "range": "± 2.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 157.26,
            "range": "± 3.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 180.12,
            "range": "± 3.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 184.99,
            "range": "± 8.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 102646.58,
            "range": "± 2065.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 148334.9,
            "range": "± 3197.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 144545.05,
            "range": "± 4061.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6792868.6,
            "range": "± 943451.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1064.27,
            "range": "± 25.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4436.67,
            "range": "± 133.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1530.17,
            "range": "± 1540.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5514.66,
            "range": "± 177.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5077.23,
            "range": "± 61.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12039.03,
            "range": "± 270.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 976.32,
            "range": "± 15.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 152.78,
            "range": "± 2.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 522413.58,
            "range": "± 24038.26",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "f6a38e14c3f2f28a04da832366e58d95a2c6beeb",
          "message": "Revise README",
          "timestamp": "2026-11-24T15:48:19+08:00",
          "tree_id": "b156bddeec446a3221a9787f2994616e22281fa9",
          "url": "https://github.com/schungx/rhai/commit/f6a38e14c3f2f28a04da832366e58d95a2c6beeb"
        },
        "date": 1795506831472,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 397231.84,
            "range": "± 8344.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.59,
            "range": "± 0.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 69.53,
            "range": "± 1.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 457.84,
            "range": "± 6.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1098.75,
            "range": "± 18.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1123.04,
            "range": "± 6.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4374008.6,
            "range": "± 98235.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 419.03,
            "range": "± 7.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 432.05,
            "range": "± 6.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10021.58,
            "range": "± 250.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8382.02,
            "range": "± 110.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10590.36,
            "range": "± 180.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 144.8,
            "range": "± 15.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 216.15,
            "range": "± 14.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 89.62,
            "range": "± 1.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 89.35,
            "range": "± 2.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 89.03,
            "range": "± 1.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1074490.4,
            "range": "± 30771.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1976423.6,
            "range": "± 76343.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1710188.4,
            "range": "± 46149.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10861.59,
            "range": "± 182.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4449.28,
            "range": "± 69.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 842.53,
            "range": "± 17.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 881.06,
            "range": "± 21.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 258.11,
            "range": "± 7.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 293.84,
            "range": "± 11.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 655.15,
            "range": "± 11.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 680.68,
            "range": "± 92.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 214.03,
            "range": "± 2.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 290.01,
            "range": "± 4.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 168.4,
            "range": "± 3.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 165.57,
            "range": "± 1.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 207.08,
            "range": "± 2.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 320.8,
            "range": "± 7.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 354.26,
            "range": "± 5.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 407.27,
            "range": "± 7.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 174165.12,
            "range": "± 2974.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 277829.07,
            "range": "± 3045.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 273244.83,
            "range": "± 2095.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11230910.9,
            "range": "± 535138.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1941.67,
            "range": "± 31.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8134.83,
            "range": "± 112.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2781.83,
            "range": "± 42.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10895.22,
            "range": "± 139.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9779.94,
            "range": "± 134.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22327.77,
            "range": "± 205.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1793.41,
            "range": "± 18.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 259.81,
            "range": "± 5.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 950159.6,
            "range": "± 12713.53",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f66a4d15153cfc124ade4b24cee50839ae15450d",
          "message": "Merge pull request #1225 from bardrop-oss/fix-optimizer-block-value\n\nKeep block values when optimizing try, empty blocks and loops",
          "timestamp": "2026-11-25T14:31:04+08:00",
          "tree_id": "4567ddf9b072d0844c6875be2efea562afa07b1a",
          "url": "https://github.com/schungx/rhai/commit/f66a4d15153cfc124ade4b24cee50839ae15450d"
        },
        "date": 1795588483045,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 316737.24,
            "range": "± 5629.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 27.01,
            "range": "± 1.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 64.22,
            "range": "± 1.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 374.78,
            "range": "± 7.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 910.73,
            "range": "± 10.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 897.56,
            "range": "± 10.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3577164,
            "range": "± 57069.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 352.45,
            "range": "± 5.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 377.95,
            "range": "± 4.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7788,
            "range": "± 101.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6589.64,
            "range": "± 101.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8651.45,
            "range": "± 119.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 118.73,
            "range": "± 3.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 172.49,
            "range": "± 2.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 74.5,
            "range": "± 0.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 74.5,
            "range": "± 1.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 74.28,
            "range": "± 1.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1035968.9,
            "range": "± 22679.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1725220.7,
            "range": "± 41594.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1397109.7,
            "range": "± 13121.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9199.73,
            "range": "± 25.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3741.65,
            "range": "± 43.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 693.53,
            "range": "± 7.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 727.37,
            "range": "± 11.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 230.05,
            "range": "± 4.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 251.2,
            "range": "± 3.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 547.9,
            "range": "± 8.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 578.73,
            "range": "± 10.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 191.76,
            "range": "± 4.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 251.71,
            "range": "± 13.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 152.43,
            "range": "± 3.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 152.74,
            "range": "± 2.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 167.23,
            "range": "± 43.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 248.03,
            "range": "± 4.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 275.24,
            "range": "± 5.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 278.07,
            "range": "± 4.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 157849.74,
            "range": "± 1703.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 239901.15,
            "range": "± 3214.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 240830.35,
            "range": "± 5179.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9496300.8,
            "range": "± 55935.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1516.34,
            "range": "± 18.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6296.05,
            "range": "± 92.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2218.34,
            "range": "± 23.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8191.86,
            "range": "± 120.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7522.77,
            "range": "± 70.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 16590.14,
            "range": "± 190.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1419.04,
            "range": "± 9.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 241.18,
            "range": "± 5.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 846226.1,
            "range": "± 7702.14",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff1a4b14e60fbf4260860412efe5ad850ed5797b",
          "message": "Merge pull request #1232 from bardrop-oss/fix-optimizer-switch-conditions\n\nKeep conditional cases when optimizing switch on a constant",
          "timestamp": "2026-11-30T15:17:20+08:00",
          "tree_id": "98185a621ab6b8d03bf4b6759485d4dfee925a31",
          "url": "https://github.com/schungx/rhai/commit/ff1a4b14e60fbf4260860412efe5ad850ed5797b"
        },
        "date": 1796023264047,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 271652.49,
            "range": "± 3464.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 15.79,
            "range": "± 0.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 41.16,
            "range": "± 0.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 292.74,
            "range": "± 3.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 732.59,
            "range": "± 15.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 802.03,
            "range": "± 10.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2842872.8,
            "range": "± 64863.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 286.63,
            "range": "± 2.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 315.49,
            "range": "± 4.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 6837.61,
            "range": "± 98.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5876.92,
            "range": "± 65.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 7062.56,
            "range": "± 79.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 101.68,
            "range": "± 0.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 145.11,
            "range": "± 1.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 64.04,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 63.97,
            "range": "± 0.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 63.95,
            "range": "± 0.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 850593.3,
            "range": "± 11773.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1437451.2,
            "range": "± 21547.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1262840.1,
            "range": "± 15651.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 7532.98,
            "range": "± 120.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3108.97,
            "range": "± 39.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 577.47,
            "range": "± 8.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 613.48,
            "range": "± 5.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 176.87,
            "range": "± 2.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 200.4,
            "range": "± 1.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 421.15,
            "range": "± 3.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 447.06,
            "range": "± 8.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 157.11,
            "range": "± 1.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 205.27,
            "range": "± 6.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 118.8,
            "range": "± 1.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 118.42,
            "range": "± 29.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 130.57,
            "range": "± 2.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 187.05,
            "range": "± 2.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 203.39,
            "range": "± 6.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 216.04,
            "range": "± 2.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 127634.69,
            "range": "± 1600.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 196379.39,
            "range": "± 2639.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 185958.58,
            "range": "± 2771.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 7403501.6,
            "range": "± 73759.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1307.74,
            "range": "± 15.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5690.07,
            "range": "± 77.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2074.37,
            "range": "± 28.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 7231.1,
            "range": "± 75.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 6764.83,
            "range": "± 86.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 15747.79,
            "range": "± 201.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1267.3,
            "range": "± 18.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 191.65,
            "range": "± 1.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 674369.65,
            "range": "± 6728.17",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94d9fe86c21683a9c45c2651a98bbb62b2bca153",
          "message": "Merge pull request #1235 from tomaionescu/fix-optimizer-const-closure\n\nKeep constant closures and native function pointers when optimizing",
          "timestamp": "2026-12-12T18:00:29+03:00",
          "tree_id": "8aed443814c5410be266d6dfc730d99bb972ac41",
          "url": "https://github.com/schungx/rhai/commit/94d9fe86c21683a9c45c2651a98bbb62b2bca153"
        },
        "date": 1797124544840,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 397386.26,
            "range": "± 55027.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.69,
            "range": "± 6.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 73.87,
            "range": "± 8.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 502.7,
            "range": "± 16.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1035.84,
            "range": "± 19.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1097.06,
            "range": "± 22.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4341252.5,
            "range": "± 99120.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 411.37,
            "range": "± 7.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 455.06,
            "range": "± 9.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10114.54,
            "range": "± 81.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8502.75,
            "range": "± 106.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10630.29,
            "range": "± 97.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 133.1,
            "range": "± 3.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 194.1,
            "range": "± 2.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 83.67,
            "range": "± 1.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 83.64,
            "range": "± 1.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 83.36,
            "range": "± 0.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1316204.76,
            "range": "± 27080.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1893382.5,
            "range": "± 33294.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1782891.25,
            "range": "± 45683.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10565.52,
            "range": "± 133.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4389.78,
            "range": "± 63.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 817.33,
            "range": "± 16.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 902.69,
            "range": "± 437.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 259.45,
            "range": "± 3.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 294.54,
            "range": "± 5.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 642.66,
            "range": "± 14.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 666.92,
            "range": "± 107.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 220.08,
            "range": "± 4.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 296.06,
            "range": "± 5.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 171.06,
            "range": "± 3.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 166.15,
            "range": "± 3.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 207.46,
            "range": "± 3.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 325.18,
            "range": "± 4.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 353.99,
            "range": "± 9.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 374.01,
            "range": "± 8.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 208213.52,
            "range": "± 2555.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 281448.73,
            "range": "± 5303.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 279219.2,
            "range": "± 5441.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11220388.8,
            "range": "± 152805.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1910.54,
            "range": "± 45.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8289.29,
            "range": "± 794.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2894.27,
            "range": "± 54.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11142.29,
            "range": "± 273.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9979.16,
            "range": "± 112.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 23437.91,
            "range": "± 422.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1816.46,
            "range": "± 57.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 263.94,
            "range": "± 32.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 968421.3,
            "range": "± 17897.4",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "a6f3a88a0e60a861a7a445479a49d56806c06394",
          "message": "Doc updates",
          "timestamp": "2026-12-13T09:18:21+08:00",
          "tree_id": "2d7a9236f0cc0744c69e261325249cd1e789c6a9",
          "url": "https://github.com/schungx/rhai/commit/a6f3a88a0e60a861a7a445479a49d56806c06394"
        },
        "date": 1797125397562,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 317763.93,
            "range": "± 7350.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.45,
            "range": "± 0.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 81.69,
            "range": "± 1.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 388.27,
            "range": "± 11.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 896.82,
            "range": "± 6.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 918.85,
            "range": "± 17.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3558253.2,
            "range": "± 26120.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 370.59,
            "range": "± 5.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 392.31,
            "range": "± 8.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8036.25,
            "range": "± 91.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6832.63,
            "range": "± 64.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8825.26,
            "range": "± 164.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 119.06,
            "range": "± 4.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 171.56,
            "range": "± 4.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 74.72,
            "range": "± 1.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 74.22,
            "range": "± 1.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 74.05,
            "range": "± 1.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1033753.8,
            "range": "± 19765.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1628934.05,
            "range": "± 40023.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1409713.5,
            "range": "± 17512.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9217.25,
            "range": "± 127.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3776.27,
            "range": "± 115.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 689.01,
            "range": "± 12.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 714.65,
            "range": "± 11.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 227.57,
            "range": "± 3.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 250.83,
            "range": "± 2.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 552.28,
            "range": "± 6.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 562.82,
            "range": "± 18.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 193.4,
            "range": "± 4.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 256.95,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 158.59,
            "range": "± 2.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 150.85,
            "range": "± 2.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 173.7,
            "range": "± 2.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 250.44,
            "range": "± 3.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 275.69,
            "range": "± 4.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 276.62,
            "range": "± 9.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 160407.46,
            "range": "± 2719.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 237134.24,
            "range": "± 3763.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 236883.33,
            "range": "± 3910.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9785312.3,
            "range": "± 686206.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1582.32,
            "range": "± 23.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6720.24,
            "range": "± 81.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2325.01,
            "range": "± 51.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8807.73,
            "range": "± 96.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7917.65,
            "range": "± 60.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17823.9,
            "range": "± 209.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1484.31,
            "range": "± 18.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 253.09,
            "range": "± 4.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 834338.8,
            "range": "± 13169.65",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62785dc6fc557d632a1c0d981e803277af398c1b",
          "message": "Merge pull request #1246 from sohan-bhat/fix/empty-inclusive-range\n\nTreat inclusive ranges like `3..=2` as empty in array, BLOB and string functions",
          "timestamp": "2026-12-13T13:20:49+03:00",
          "tree_id": "b62dad92f3ca73cfea5e8e5d06a1f972cfa55eb4",
          "url": "https://github.com/schungx/rhai/commit/62785dc6fc557d632a1c0d981e803277af398c1b"
        },
        "date": 1797157458091,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 280328.02,
            "range": "± 4928.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 20.21,
            "range": "± 0.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 40.99,
            "range": "± 0.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 284.91,
            "range": "± 4.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 729.54,
            "range": "± 9.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 758.09,
            "range": "± 10.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2812968.8,
            "range": "± 48980.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 284.85,
            "range": "± 3.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 303.53,
            "range": "± 3.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 6932.15,
            "range": "± 54.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5925.34,
            "range": "± 53.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 7247.8,
            "range": "± 92.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 100.8,
            "range": "± 0.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 146.94,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 63.83,
            "range": "± 0.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 63.88,
            "range": "± 0.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 63.94,
            "range": "± 0.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 843512.6,
            "range": "± 7050.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1419368.5,
            "range": "± 14016.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1249417.4,
            "range": "± 7219.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 7573.52,
            "range": "± 145.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3123.68,
            "range": "± 57.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 583.76,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 609.62,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 178.25,
            "range": "± 2.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 204.98,
            "range": "± 2.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 425.81,
            "range": "± 6.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 457.09,
            "range": "± 6.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 158.36,
            "range": "± 2.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 206.15,
            "range": "± 1.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 118.08,
            "range": "± 1.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 119.23,
            "range": "± 1.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 130.65,
            "range": "± 1.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 189.62,
            "range": "± 2.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 209.31,
            "range": "± 4.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 227.19,
            "range": "± 3.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 127001.71,
            "range": "± 1023.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 196091.02,
            "range": "± 1942.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 186224.6,
            "range": "± 2022.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 7325671.3,
            "range": "± 46062.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1316.8,
            "range": "± 20.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5661.16,
            "range": "± 62.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1966.91,
            "range": "± 30.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 7251.8,
            "range": "± 99.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 6804.07,
            "range": "± 78.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 15902.63,
            "range": "± 264.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1269.43,
            "range": "± 14.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 194.14,
            "range": "± 1.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 666226.85,
            "range": "± 7217.53",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ec15677ca48e3b5a37632596380552b7256a71d",
          "message": "Merge pull request #1242 from rhaiscript/copilot/fix-regression-in-1-26\n\nFix AST-walker resolution of closures returned in module maps",
          "timestamp": "2026-12-15T23:40:28+08:00",
          "tree_id": "001172fab3274e1be1a2c2138618a55d5282b255",
          "url": "https://github.com/schungx/rhai/commit/2ec15677ca48e3b5a37632596380552b7256a71d"
        },
        "date": 1797349459581,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 323985.4,
            "range": "± 8774.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.51,
            "range": "± 0.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 65.52,
            "range": "± 1.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 368.99,
            "range": "± 12.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 885.48,
            "range": "± 12.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 902.52,
            "range": "± 9.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3593134.3,
            "range": "± 29699.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 374.44,
            "range": "± 4.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 373.95,
            "range": "± 5.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7998.55,
            "range": "± 141.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6789.24,
            "range": "± 89.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8838.98,
            "range": "± 302.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 119.56,
            "range": "± 2.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 171.03,
            "range": "± 3.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 74.7,
            "range": "± 0.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 74.7,
            "range": "± 1.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 74.08,
            "range": "± 0.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1057154.5,
            "range": "± 25770.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1632847.15,
            "range": "± 80307.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1440433.43,
            "range": "± 28339.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9293.34,
            "range": "± 68.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3846.05,
            "range": "± 102.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 701.29,
            "range": "± 49.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 703.7,
            "range": "± 8.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 223.89,
            "range": "± 3.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 252.53,
            "range": "± 3.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 579.66,
            "range": "± 7.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 564.47,
            "range": "± 9.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 191.95,
            "range": "± 2.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 254.59,
            "range": "± 3.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 147.83,
            "range": "± 2.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 146.94,
            "range": "± 2.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 171.34,
            "range": "± 6.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 245.74,
            "range": "± 4.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 276.98,
            "range": "± 4.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 290.3,
            "range": "± 3.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 161151.41,
            "range": "± 1652.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 236397.6,
            "range": "± 3528.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 240959.11,
            "range": "± 3006.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9766589.4,
            "range": "± 45523.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1517.31,
            "range": "± 20.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6622.73,
            "range": "± 121.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2272.05,
            "range": "± 29.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8639.69,
            "range": "± 115.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7803.61,
            "range": "± 153.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17583.32,
            "range": "± 191.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1485.8,
            "range": "± 20.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 247.56,
            "range": "± 4.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 861726.2,
            "range": "± 14615.2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b2854310b10096074b08f46d8c37d21f2f07121",
          "message": "Merge pull request #1244 from tomaionescu/fix-unsigned-shift-right\n\nReturn zero from `>>` on unsigned integers shifted by their width or more",
          "timestamp": "2026-12-15T23:43:26+08:00",
          "tree_id": "d60e112c24cee5a1110719d44f6d650889b892a0",
          "url": "https://github.com/schungx/rhai/commit/1b2854310b10096074b08f46d8c37d21f2f07121"
        },
        "date": 1797349593116,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 240165.74,
            "range": "± 8882.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.34,
            "range": "± 0.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 36.75,
            "range": "± 21.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 272.94,
            "range": "± 5.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 638.21,
            "range": "± 238.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 666.29,
            "range": "± 46.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2564096.6,
            "range": "± 65490.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 270.5,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 287.68,
            "range": "± 10.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 6099.76,
            "range": "± 346.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5043.18,
            "range": "± 72.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6517,
            "range": "± 146.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 90.52,
            "range": "± 2.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 128.38,
            "range": "± 3.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 58.03,
            "range": "± 2.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 57.05,
            "range": "± 0.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 56.9,
            "range": "± 0.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 746960.7,
            "range": "± 60668.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1239092.8,
            "range": "± 17410.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1271516.5,
            "range": "± 105962.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6951.93,
            "range": "± 183.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2891.05,
            "range": "± 52.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 516.24,
            "range": "± 12.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 521.24,
            "range": "± 14.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 163.47,
            "range": "± 2.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 189.53,
            "range": "± 4.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 455.86,
            "range": "± 95.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 446.31,
            "range": "± 11.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 147,
            "range": "± 1.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 189.53,
            "range": "± 4.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 103.54,
            "range": "± 1.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 106.17,
            "range": "± 11.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 128.96,
            "range": "± 3.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 178.94,
            "range": "± 6.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 202.88,
            "range": "± 4.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 201.44,
            "range": "± 8.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 117201.29,
            "range": "± 14887.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 180378.68,
            "range": "± 5044.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 176185.42,
            "range": "± 4561.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6990214.4,
            "range": "± 201679.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1102.75,
            "range": "± 26.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4956.49,
            "range": "± 247.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1760.13,
            "range": "± 33.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6328.99,
            "range": "± 183.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5823.18,
            "range": "± 258.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 14260.26,
            "range": "± 307.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1123.99,
            "range": "± 25.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 184.06,
            "range": "± 4.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 625453.25,
            "range": "± 13660.47",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01c7124fd7114166706022c0f3a4cb8751c5a2c3",
          "message": "Merge pull request #1243 from yuvalrakavy/fast-function-name-lookup\n\nLook up function names by index when parsing a variable",
          "timestamp": "2026-12-16T15:30:58+08:00",
          "tree_id": "4ff3feadbb0305c98a9812049e09c1430c87cb23",
          "url": "https://github.com/schungx/rhai/commit/01c7124fd7114166706022c0f3a4cb8751c5a2c3"
        },
        "date": 1797406659574,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 228361.54,
            "range": "± 7280.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.31,
            "range": "± 0.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 34.79,
            "range": "± 1.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 266.71,
            "range": "± 5.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 629.73,
            "range": "± 15.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 647,
            "range": "± 22.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2598772.55,
            "range": "± 108837.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 259.75,
            "range": "± 4.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 273.09,
            "range": "± 11.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5594.07,
            "range": "± 102.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4763.33,
            "range": "± 93.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6076.24,
            "range": "± 115.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 87.84,
            "range": "± 1.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 122.04,
            "range": "± 1.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 54.8,
            "range": "± 1.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 54.38,
            "range": "± 1.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 54.25,
            "range": "± 1.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 711551.5,
            "range": "± 18222.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1193201.5,
            "range": "± 51262.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1197682.25,
            "range": "± 153030.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6574.62,
            "range": "± 138.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2737.35,
            "range": "± 74.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 461.56,
            "range": "± 11.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 470.55,
            "range": "± 25.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 160.37,
            "range": "± 12.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 169.63,
            "range": "± 7.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 353.51,
            "range": "± 9.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 372.18,
            "range": "± 12.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 139.52,
            "range": "± 2.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 178.19,
            "range": "± 69.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 98.61,
            "range": "± 2.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 100.46,
            "range": "± 1.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 115.28,
            "range": "± 2.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 173.52,
            "range": "± 7.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 200.47,
            "range": "± 23.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 187.43,
            "range": "± 6.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 110270.99,
            "range": "± 32047.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 171309.15,
            "range": "± 3356.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 175199.58,
            "range": "± 7385.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6678802.95,
            "range": "± 522495.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1032.56,
            "range": "± 14.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4688.19,
            "range": "± 68.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1641.18,
            "range": "± 29.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6154.01,
            "range": "± 266.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5609.97,
            "range": "± 153.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 13633.77,
            "range": "± 240.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1069.82,
            "range": "± 15.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 168.83,
            "range": "± 3.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 589273.6,
            "range": "± 15249.85",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "dcbfc07e3dbde413d8d40efca15e66f48d740b53",
          "message": "Merge pull request #1254 from rhaiscript/syntax-gen\n\nAdd custom syntax generator",
          "timestamp": "2026-12-18T15:39:22+08:00",
          "tree_id": "6bceb890efd66828041058c552f678a98c3cc649",
          "url": "https://github.com/schungx/rhai/commit/dcbfc07e3dbde413d8d40efca15e66f48d740b53"
        },
        "date": 1797581008879,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 410098.82,
            "range": "± 8520.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.77,
            "range": "± 0.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 68.82,
            "range": "± 1.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 474.07,
            "range": "± 9.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1033.1,
            "range": "± 13.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1076.3,
            "range": "± 20.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4326253.1,
            "range": "± 53546.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 405.07,
            "range": "± 8.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 423.39,
            "range": "± 11.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10411.82,
            "range": "± 337.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8839.71,
            "range": "± 165.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10958.91,
            "range": "± 248.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 133.46,
            "range": "± 7.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 191.65,
            "range": "± 2.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 83.69,
            "range": "± 1.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 83.97,
            "range": "± 1.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 83.4,
            "range": "± 2.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1246812.02,
            "range": "± 74833.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1943011,
            "range": "± 88599.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1657747,
            "range": "± 21082.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10467.16,
            "range": "± 1043.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4304.26,
            "range": "± 54.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 851.14,
            "range": "± 22.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 910.7,
            "range": "± 39.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 308.18,
            "range": "± 5.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 351.75,
            "range": "± 5.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 644.86,
            "range": "± 9.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 664.59,
            "range": "± 14.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 215.87,
            "range": "± 4.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 290.33,
            "range": "± 14.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 168.51,
            "range": "± 11.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 164.4,
            "range": "± 3.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 204.01,
            "range": "± 3.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 319.4,
            "range": "± 4.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 346.24,
            "range": "± 5.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 373.23,
            "range": "± 7.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 192520.14,
            "range": "± 3332.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 272554.4,
            "range": "± 4413.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 266927.03,
            "range": "± 6176.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11213774.9,
            "range": "± 127151.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1940.96,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8261.82,
            "range": "± 162.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2910.39,
            "range": "± 55.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10931.79,
            "range": "± 185.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9981.39,
            "range": "± 244.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22934.03,
            "range": "± 327.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1826.65,
            "range": "± 45.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 269.4,
            "range": "± 13.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 1025818.4,
            "range": "± 15809.99",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26d67f92a43c2439a4304c72bf55a05b366c89a5",
          "message": "Merge pull request #1255 from bardrop-oss/fix-retain-empty-portion\n\nRemove every item in array and BLOB retain when the portion to keep is empty",
          "timestamp": "2026-12-19T11:18:21+08:00",
          "tree_id": "98813c483822c5231bb33c918b2b119707fc57c0",
          "url": "https://github.com/schungx/rhai/commit/26d67f92a43c2439a4304c72bf55a05b366c89a5"
        },
        "date": 1797650534892,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 365749.32,
            "range": "± 8462",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 21.06,
            "range": "± 1.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 53.55,
            "range": "± 2.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 353.35,
            "range": "± 5.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 930.65,
            "range": "± 37.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1008.35,
            "range": "± 16.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3578611.1,
            "range": "± 27818.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 358.39,
            "range": "± 5.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 392.43,
            "range": "± 3.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8653.59,
            "range": "± 145.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7412.28,
            "range": "± 153.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9023.25,
            "range": "± 294.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 125.99,
            "range": "± 1.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 180.45,
            "range": "± 1.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 79.8,
            "range": "± 0.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 79.75,
            "range": "± 1.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 79.76,
            "range": "± 1.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1049881.8,
            "range": "± 8260.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1801526.3,
            "range": "± 15727.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1559231.4,
            "range": "± 15562.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9493.7,
            "range": "± 111.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3912.81,
            "range": "± 109.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 720.07,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 779.14,
            "range": "± 16.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 220.82,
            "range": "± 4.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 256.8,
            "range": "± 6.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 542.8,
            "range": "± 7.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 570.93,
            "range": "± 15.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 196.63,
            "range": "± 1.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 257.16,
            "range": "± 10.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 149.23,
            "range": "± 8.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 148.23,
            "range": "± 0.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 165.27,
            "range": "± 3.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 240.22,
            "range": "± 3.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 261.14,
            "range": "± 4.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 279.41,
            "range": "± 4.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 157966.76,
            "range": "± 1173.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 244533.73,
            "range": "± 2543.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 231151.67,
            "range": "± 1615.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9577039.4,
            "range": "± 55890.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1676.1,
            "range": "± 49.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 7050.6,
            "range": "± 196.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2516.97,
            "range": "± 49.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9166.43,
            "range": "± 267.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8435.63,
            "range": "± 288.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 19986.62,
            "range": "± 246.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1581.72,
            "range": "± 34.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 242.31,
            "range": "± 5.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 836488.6,
            "range": "± 27087.34",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "f1bfe3bc5ae23fdf5f75b51df6ba4a200502d304",
          "message": "Change custom syntax generator to acyclic graph-based for better\nresources usage",
          "timestamp": "2026-12-19T15:17:01+08:00",
          "tree_id": "cb51fdf9b6c191c0802aeec5e065a80373034259",
          "url": "https://github.com/schungx/rhai/commit/f1bfe3bc5ae23fdf5f75b51df6ba4a200502d304"
        },
        "date": 1797664983301,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 315520.7,
            "range": "± 11242.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 29.53,
            "range": "± 2.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 67.21,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 419.16,
            "range": "± 39.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 890.71,
            "range": "± 7.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 963.89,
            "range": "± 87.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3653890.1,
            "range": "± 307936.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 358.26,
            "range": "± 25.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 380.77,
            "range": "± 20.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7981.24,
            "range": "± 254.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6923.81,
            "range": "± 394.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8923.48,
            "range": "± 55.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 129.38,
            "range": "± 8.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 176.89,
            "range": "± 4.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.34,
            "range": "± 1.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.39,
            "range": "± 1.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.99,
            "range": "± 1.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1032405.82,
            "range": "± 13351.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1587077.2,
            "range": "± 23744.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1402341.4,
            "range": "± 16038.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9200.5,
            "range": "± 133.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3873.25,
            "range": "± 251.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 706.05,
            "range": "± 14.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 739.33,
            "range": "± 54.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 243.98,
            "range": "± 5.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 271.74,
            "range": "± 15.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 600.54,
            "range": "± 69.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 566.66,
            "range": "± 10.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 190.05,
            "range": "± 14.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 251.03,
            "range": "± 32.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 165.92,
            "range": "± 10.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 151.41,
            "range": "± 2.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 166.96,
            "range": "± 4.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 242.71,
            "range": "± 4.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 285.45,
            "range": "± 10.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 288.63,
            "range": "± 11.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 156753.69,
            "range": "± 1753.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 238816.58,
            "range": "± 6065.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 235660.4,
            "range": "± 12284.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9671963.6,
            "range": "± 174026.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1551.14,
            "range": "± 31.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6593.93,
            "range": "± 98.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2297.64,
            "range": "± 25.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8476.02,
            "range": "± 65.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7783.58,
            "range": "± 67.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17510.89,
            "range": "± 244.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1439.85,
            "range": "± 37.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 238.35,
            "range": "± 9.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 910700.9,
            "range": "± 12762.07",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "badea7cce82a9206d44f7fa1d629e7302af45348",
          "message": "Merge pull request #1258 from 1AbdullahButt/fix/blob-splice-insert\n\nInsert at the start position when a BLOB splice portion is empty",
          "timestamp": "2026-12-21T14:03:40+08:00",
          "tree_id": "6ba4a002abead4d066fed8c36ab2cfca4795281b",
          "url": "https://github.com/schungx/rhai/commit/badea7cce82a9206d44f7fa1d629e7302af45348"
        },
        "date": 1797833228493,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 225278.81,
            "range": "± 7765.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 12.66,
            "range": "± 0.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 32.68,
            "range": "± 2.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 255.78,
            "range": "± 3.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 580.63,
            "range": "± 21.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 605.03,
            "range": "± 40.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2351454,
            "range": "± 778088.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 237.37,
            "range": "± 2.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 262.14,
            "range": "± 3.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5557.09,
            "range": "± 56.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4778.62,
            "range": "± 98.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6081.53,
            "range": "± 280.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 84.03,
            "range": "± 7.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 120.42,
            "range": "± 4.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 52.66,
            "range": "± 1.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 51.98,
            "range": "± 27.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 51.49,
            "range": "± 3.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 669766.45,
            "range": "± 31443.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1116722.6,
            "range": "± 20743.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1017791.8,
            "range": "± 19817.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6439.36,
            "range": "± 262.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2653.51,
            "range": "± 107.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 451.87,
            "range": "± 6.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 467.37,
            "range": "± 11.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 144.85,
            "range": "± 3.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 175.42,
            "range": "± 7.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 343.64,
            "range": "± 4.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 354.84,
            "range": "± 19.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 136.97,
            "range": "± 3.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 169.99,
            "range": "± 2.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 92.9,
            "range": "± 1.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 94.56,
            "range": "± 1.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 111.47,
            "range": "± 1.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 154.17,
            "range": "± 2.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 184.67,
            "range": "± 8.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 180.66,
            "range": "± 8.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 102949.26,
            "range": "± 4543.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 168659.71,
            "range": "± 53667.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 168723.96,
            "range": "± 11078.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6504140.6,
            "range": "± 399911.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1056.17,
            "range": "± 29.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4549.69,
            "range": "± 248.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1667.67,
            "range": "± 59.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6152.98,
            "range": "± 2022.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5465.86,
            "range": "± 436.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12846.64,
            "range": "± 7844",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 991.33,
            "range": "± 20.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 168.7,
            "range": "± 6.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 606350.9,
            "range": "± 26847.44",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1efc713930e85f166d8a2aa4b25d65913c0e6510",
          "message": "Merge pull request #1245 from rhaiscript/fix-grain-qualified-assignment\n\nVM: Fix Grain qualified variable assignments",
          "timestamp": "2026-12-22T08:27:51+08:00",
          "tree_id": "941fa1a87a83fcd7f553892d7af0d2ef8cbe9a6d",
          "url": "https://github.com/schungx/rhai/commit/1efc713930e85f166d8a2aa4b25d65913c0e6510"
        },
        "date": 1797901540532,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 280720.23,
            "range": "± 4381.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 15.94,
            "range": "± 0.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 41.94,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 285.2,
            "range": "± 2.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 741.63,
            "range": "± 11.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 758.05,
            "range": "± 7.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2828280.3,
            "range": "± 40101.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 287.21,
            "range": "± 1.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 307.26,
            "range": "± 1.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 6960.74,
            "range": "± 139.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5965.04,
            "range": "± 97.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 7192.97,
            "range": "± 68.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 101.03,
            "range": "± 1.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 144.69,
            "range": "± 1.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 64.06,
            "range": "± 0.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 63.98,
            "range": "± 0.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 63.93,
            "range": "± 0.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 844520.9,
            "range": "± 10037.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1423453,
            "range": "± 13159.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1257340.3,
            "range": "± 10449.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 7550.02,
            "range": "± 88.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3118.28,
            "range": "± 40.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 576.79,
            "range": "± 6.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 609.8,
            "range": "± 5.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 178.05,
            "range": "± 2.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 204.3,
            "range": "± 3.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 420.99,
            "range": "± 6.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 445.69,
            "range": "± 19.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 157.97,
            "range": "± 2.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 205.91,
            "range": "± 3.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 119.84,
            "range": "± 1.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 118.98,
            "range": "± 2.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 131.07,
            "range": "± 1.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 188.27,
            "range": "± 3.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 206.87,
            "range": "± 2.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 216.2,
            "range": "± 3.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 126444.14,
            "range": "± 1722.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 195816.78,
            "range": "± 2285.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 186183,
            "range": "± 2257.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 7389673.1,
            "range": "± 98565.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1309.04,
            "range": "± 16.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5732.84,
            "range": "± 80.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1956.08,
            "range": "± 20.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 7439.18,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 6753.13,
            "range": "± 71.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 15996.72,
            "range": "± 143.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1274.07,
            "range": "± 15.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 198.54,
            "range": "± 1.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 667453.8,
            "range": "± 9100.96",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5014b8dde902f957c34a513384f20e0dc3942c84",
          "message": "Merge pull request #1269 from alex00010/infinite-float-comparison\n\nFix comparisons with infinite floating-point numbers",
          "timestamp": "2026-12-23T17:23:01+08:00",
          "tree_id": "9311b7906c40c7748bcb08082c63e78484638288",
          "url": "https://github.com/schungx/rhai/commit/5014b8dde902f957c34a513384f20e0dc3942c84"
        },
        "date": 1798018256259,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 237273.41,
            "range": "± 12327.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.63,
            "range": "± 0.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 37.35,
            "range": "± 1.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 257.02,
            "range": "± 6.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 634.82,
            "range": "± 14.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 646.45,
            "range": "± 95.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2573641.7,
            "range": "± 85770.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 258.39,
            "range": "± 8.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 277.39,
            "range": "± 22.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5655.81,
            "range": "± 160.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4918.18,
            "range": "± 98.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6287.61,
            "range": "± 992.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 89.83,
            "range": "± 2.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 125.78,
            "range": "± 2.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 55.65,
            "range": "± 1.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 55.69,
            "range": "± 1.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 56.07,
            "range": "± 6.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 734078.5,
            "range": "± 40458.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1216200.7,
            "range": "± 38416.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1099505.3,
            "range": "± 28033.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6580.54,
            "range": "± 125.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2736.01,
            "range": "± 135.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 463.11,
            "range": "± 11.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 481.43,
            "range": "± 20.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 153.02,
            "range": "± 4.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 175.37,
            "range": "± 12.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 365.92,
            "range": "± 10.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 382.52,
            "range": "± 17.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 141.34,
            "range": "± 3.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 182.14,
            "range": "± 4.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 100.36,
            "range": "± 2.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 100.87,
            "range": "± 49.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 118.23,
            "range": "± 3.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 173.62,
            "range": "± 9.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 197.38,
            "range": "± 3.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 202.04,
            "range": "± 8.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 109461.7,
            "range": "± 3049.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 169948.22,
            "range": "± 5119.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 169459.92,
            "range": "± 5631.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6726715.8,
            "range": "± 159189.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1055.37,
            "range": "± 126.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4670.09,
            "range": "± 108.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1631.33,
            "range": "± 616.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6306.53,
            "range": "± 96.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5705.61,
            "range": "± 106.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 13520.3,
            "range": "± 339.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1081.23,
            "range": "± 27.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 180.01,
            "range": "± 2.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 596016,
            "range": "± 19564.2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07ae8510d6e105b44cc0fe5bedc0c1092d5a6eb5",
          "message": "Merge pull request #1272 from AurkoDatta/to-json-escape-strings\n\nWrite strings as valid JSON in to_json",
          "timestamp": "2026-12-24T11:17:18+08:00",
          "tree_id": "b52d99ec4487008361016e5d883001c7876520d3",
          "url": "https://github.com/schungx/rhai/commit/07ae8510d6e105b44cc0fe5bedc0c1092d5a6eb5"
        },
        "date": 1798084839847,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 215005.86,
            "range": "± 116085.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 12.43,
            "range": "± 0.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 33.09,
            "range": "± 1.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 255,
            "range": "± 2.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 604.74,
            "range": "± 27.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 609.89,
            "range": "± 46.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2289175,
            "range": "± 36617.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 237.86,
            "range": "± 7.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 264.04,
            "range": "± 11.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5334.13,
            "range": "± 115.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4583.31,
            "range": "± 54.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 5849.98,
            "range": "± 105.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 85.15,
            "range": "± 0.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 118.36,
            "range": "± 0.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 54.32,
            "range": "± 2.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 54.19,
            "range": "± 0.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 54.04,
            "range": "± 0.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 715433.5,
            "range": "± 16510.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1161820.62,
            "range": "± 13454.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1083963.4,
            "range": "± 24407.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6553.19,
            "range": "± 50.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2790.3,
            "range": "± 210.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 440.63,
            "range": "± 4.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 463.19,
            "range": "± 7.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 142.6,
            "range": "± 4.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 172.85,
            "range": "± 2.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 340.47,
            "range": "± 9.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 383.71,
            "range": "± 11.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 141.22,
            "range": "± 4.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 174.84,
            "range": "± 1.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 96.64,
            "range": "± 1.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 97.06,
            "range": "± 2.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 109.32,
            "range": "± 1.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 159.37,
            "range": "± 11.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 184.4,
            "range": "± 156.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 185.77,
            "range": "± 2.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 108725.3,
            "range": "± 1583.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 156761.06,
            "range": "± 10059.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 154474.29,
            "range": "± 8867.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6526105.5,
            "range": "± 272185.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1028.77,
            "range": "± 12.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4406.24,
            "range": "± 75.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1499.18,
            "range": "± 31.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5826.46,
            "range": "± 163.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5215.89,
            "range": "± 36.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12546.24,
            "range": "± 188.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 992.33,
            "range": "± 11.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 170.35,
            "range": "± 2.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 545824.88,
            "range": "± 2353.66",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "ff17271243bf4cf891f3680514e8a87f80dc6bd5",
          "message": "Remove volatile warnings on stable API's",
          "timestamp": "2026-12-24T12:21:29+08:00",
          "tree_id": "74710e6edd9c00a263960dcbb7b95b72c840487b",
          "url": "https://github.com/schungx/rhai/commit/ff17271243bf4cf891f3680514e8a87f80dc6bd5"
        },
        "date": 1798086286413,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 313980.81,
            "range": "± 7941.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 26.7,
            "range": "± 0.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 64.96,
            "range": "± 1.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 393.34,
            "range": "± 6.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 879.02,
            "range": "± 11.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 892.96,
            "range": "± 14.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3490098,
            "range": "± 38369.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 344.03,
            "range": "± 5.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 360.02,
            "range": "± 28.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8044.98,
            "range": "± 106.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6822.86,
            "range": "± 72.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8877.64,
            "range": "± 90.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 117.87,
            "range": "± 2.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 172.33,
            "range": "± 3.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 74,
            "range": "± 1.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.79,
            "range": "± 1.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.35,
            "range": "± 1.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 998513.45,
            "range": "± 18990.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1593992,
            "range": "± 39687.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1414553.4,
            "range": "± 18174.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9256.11,
            "range": "± 63.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3872.1,
            "range": "± 50.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 750.21,
            "range": "± 11.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 758,
            "range": "± 10.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 236.61,
            "range": "± 2.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 283.56,
            "range": "± 5.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 606.99,
            "range": "± 9.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 655.04,
            "range": "± 42.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 190.33,
            "range": "± 5.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 266,
            "range": "± 5.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 157,
            "range": "± 3.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 154.85,
            "range": "± 3.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 168.09,
            "range": "± 4.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 259.18,
            "range": "± 6.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 280.24,
            "range": "± 3.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 289.5,
            "range": "± 2.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 169875.33,
            "range": "± 2975.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 241314.43,
            "range": "± 2501.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 244387.35,
            "range": "± 5564.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10224571.7,
            "range": "± 118706.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1587.12,
            "range": "± 27.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6691.43,
            "range": "± 80.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2315.12,
            "range": "± 28.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8643.03,
            "range": "± 243.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7914.06,
            "range": "± 132.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 18157.12,
            "range": "± 164.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1714.16,
            "range": "± 7.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 243.08,
            "range": "± 6.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 830525.6,
            "range": "± 11957.61",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "a945658595d09c76c2d9575f5c8ec0a5091944ae",
          "message": "Remove volatile warnings on stable API's",
          "timestamp": "2026-12-24T17:42:01+08:00",
          "tree_id": "f73f6a7e73cbccfbc4f7ead3c3b76a27b311ff4c",
          "url": "https://github.com/schungx/rhai/commit/a945658595d09c76c2d9575f5c8ec0a5091944ae"
        },
        "date": 1798105549120,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 402359.43,
            "range": "± 6532.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.39,
            "range": "± 0.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 69.2,
            "range": "± 1.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 496.59,
            "range": "± 9.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1084.59,
            "range": "± 16.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1118.06,
            "range": "± 18.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4229585,
            "range": "± 88540.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 399.38,
            "range": "± 11.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 432.84,
            "range": "± 7.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10452.47,
            "range": "± 246.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8942.09,
            "range": "± 3070.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10713.45,
            "range": "± 160.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 131.95,
            "range": "± 1.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 192.52,
            "range": "± 2.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 83.36,
            "range": "± 2.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 84.82,
            "range": "± 0.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 83.34,
            "range": "± 1.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1346309.14,
            "range": "± 25655.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1856719.5,
            "range": "± 57208.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1642675.4,
            "range": "± 283399.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10460.16,
            "range": "± 128.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4413.02,
            "range": "± 63.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 942.98,
            "range": "± 15.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 996.07,
            "range": "± 15.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 273.41,
            "range": "± 4.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 313.21,
            "range": "± 7.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 648.83,
            "range": "± 11.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 682.87,
            "range": "± 6.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 226.03,
            "range": "± 5.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 294.66,
            "range": "± 9.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 170.09,
            "range": "± 2.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 174.65,
            "range": "± 3.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 206.43,
            "range": "± 122.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 334.72,
            "range": "± 3.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 355.47,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 388.57,
            "range": "± 7.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 188916.77,
            "range": "± 4059.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 281493.27,
            "range": "± 3309.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 280803.17,
            "range": "± 14627.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11232970,
            "range": "± 164909.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1915.31,
            "range": "± 38.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8254.42,
            "range": "± 179.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2775.89,
            "range": "± 53.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10789.33,
            "range": "± 225.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9935.16,
            "range": "± 142.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22637.81,
            "range": "± 582.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1773.36,
            "range": "± 34.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 276.5,
            "range": "± 3.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 1015302.6,
            "range": "± 14709.34",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "d9ae1af4cd10bdfb7195522dcc278091bb4097c7",
          "message": "Remove volatile warnings on stable API's",
          "timestamp": "2026-12-24T17:44:34+08:00",
          "tree_id": "13a9bb7299d50715fefedb29e7b4a70ec425e707",
          "url": "https://github.com/schungx/rhai/commit/d9ae1af4cd10bdfb7195522dcc278091bb4097c7"
        },
        "date": 1798105689182,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 313184.18,
            "range": "± 10448.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 27.12,
            "range": "± 0.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 64.71,
            "range": "± 1.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 382.34,
            "range": "± 7.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 916.97,
            "range": "± 14.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 934.24,
            "range": "± 16.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3834132.9,
            "range": "± 26996.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 347.73,
            "range": "± 8.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 417.38,
            "range": "± 11.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8117.31,
            "range": "± 71.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6933.23,
            "range": "± 67.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8964.66,
            "range": "± 57.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 117.27,
            "range": "± 2.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 170.69,
            "range": "± 3.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.04,
            "range": "± 2.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.6,
            "range": "± 1.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.56,
            "range": "± 2.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1044261.24,
            "range": "± 22999.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1577614.8,
            "range": "± 23725.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1408106.8,
            "range": "± 18578.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9131.95,
            "range": "± 701.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3779.78,
            "range": "± 47.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 767.93,
            "range": "± 16.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 790.32,
            "range": "± 8.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 223.52,
            "range": "± 3.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 262.09,
            "range": "± 4.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 535.9,
            "range": "± 34.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 584.17,
            "range": "± 26.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 195.95,
            "range": "± 7.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 250.75,
            "range": "± 3.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 157.99,
            "range": "± 3.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 157.09,
            "range": "± 5.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 170.26,
            "range": "± 7.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 255.4,
            "range": "± 4.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 281.08,
            "range": "± 6.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 291.83,
            "range": "± 8.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 151079.02,
            "range": "± 2121.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 242925.74,
            "range": "± 3526.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 229775.33,
            "range": "± 2981.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9643870.8,
            "range": "± 64762.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1598.77,
            "range": "± 23.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6538.04,
            "range": "± 306.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2305.45,
            "range": "± 38.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8590.22,
            "range": "± 120.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7755.37,
            "range": "± 97.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17186.2,
            "range": "± 201.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1431.29,
            "range": "± 24.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 261.24,
            "range": "± 3.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 840003.55,
            "range": "± 5871.47",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "14cfcda6466febc6d5572759588cd8d9a3f93ee9",
          "message": "Merge pull request #1277 from thekuddlekoala/shared-type-name\n\nName the value's type in cast errors on shared values",
          "timestamp": "2026-12-24T18:17:22+08:00",
          "tree_id": "2b4a628f344686c5f321be14a6507f4516f6a98d",
          "url": "https://github.com/schungx/rhai/commit/14cfcda6466febc6d5572759588cd8d9a3f93ee9"
        },
        "date": 1798107701896,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 281609.16,
            "range": "± 3659.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 15.88,
            "range": "± 0.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 41.81,
            "range": "± 1.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 290.98,
            "range": "± 3.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 751.15,
            "range": "± 14.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 767.15,
            "range": "± 10.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2834372,
            "range": "± 35665.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 289.12,
            "range": "± 3.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 314.06,
            "range": "± 13.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 6932.19,
            "range": "± 119.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6005.85,
            "range": "± 71.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 7142.13,
            "range": "± 132.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 101.31,
            "range": "± 2.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 146.27,
            "range": "± 2.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 63.98,
            "range": "± 1.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 63.88,
            "range": "± 0.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 63.83,
            "range": "± 0.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 832667.5,
            "range": "± 12811.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1409839,
            "range": "± 19381.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1249691.4,
            "range": "± 14115.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 7528.11,
            "range": "± 110.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3129.6,
            "range": "± 34.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 565.6,
            "range": "± 2.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 598.26,
            "range": "± 7.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 177.27,
            "range": "± 2.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 201.82,
            "range": "± 3.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 423.12,
            "range": "± 4.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 449.39,
            "range": "± 3.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 156.99,
            "range": "± 1.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 205.23,
            "range": "± 2.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 117.25,
            "range": "± 1.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 118.62,
            "range": "± 2.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 128.53,
            "range": "± 1.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 187.57,
            "range": "± 3.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 204.84,
            "range": "± 4.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 215.01,
            "range": "± 2.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 126034.17,
            "range": "± 1726.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 194804.9,
            "range": "± 2017.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 184631.85,
            "range": "± 2141.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 7400839.9,
            "range": "± 34088.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1324.83,
            "range": "± 15.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5690.76,
            "range": "± 138.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1966.92,
            "range": "± 24.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 7273.91,
            "range": "± 79.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 6754.03,
            "range": "± 110.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 15647.29,
            "range": "± 148.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1283.79,
            "range": "± 17.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 212.21,
            "range": "± 2.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 663200.3,
            "range": "± 6777.36",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "26bca7b782e3084ab29fc4332bcdc386e6fc6f7e",
          "message": "rhai-syntax-gen - remove clippy warnings in generated code",
          "timestamp": "2026-12-27T18:51:46+08:00",
          "tree_id": "b69b4f392cf2210941e30bcdad98348e5bb1b2ba",
          "url": "https://github.com/schungx/rhai/commit/26bca7b782e3084ab29fc4332bcdc386e6fc6f7e"
        },
        "date": 1798368933344,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 215631.06,
            "range": "± 7574.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 12.16,
            "range": "± 1.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 34.54,
            "range": "± 2.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 268.62,
            "range": "± 7.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 581.63,
            "range": "± 22.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 587.64,
            "range": "± 18.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2343167.9,
            "range": "± 35201.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 236.14,
            "range": "± 3.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 255.48,
            "range": "± 2.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5336.83,
            "range": "± 56.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4596.7,
            "range": "± 229.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 5784.39,
            "range": "± 82.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 82.78,
            "range": "± 1.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 118.72,
            "range": "± 2.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 51.38,
            "range": "± 0.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 51.45,
            "range": "± 0.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 51.74,
            "range": "± 3.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 638786.15,
            "range": "± 5870.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1106560.3,
            "range": "± 43419.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1113491.8,
            "range": "± 115061.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6213.72,
            "range": "± 115.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2678.44,
            "range": "± 127.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 457.12,
            "range": "± 11.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 453.03,
            "range": "± 18.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 143.27,
            "range": "± 3.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 165.67,
            "range": "± 2.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 342.24,
            "range": "± 3.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 364.37,
            "range": "± 6.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 129.19,
            "range": "± 3.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 168.68,
            "range": "± 1.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 93.51,
            "range": "± 0.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 96,
            "range": "± 2.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 108.29,
            "range": "± 1.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 163.59,
            "range": "± 4.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 183.87,
            "range": "± 2.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 186.5,
            "range": "± 2.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 102011.9,
            "range": "± 2285.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 163040.01,
            "range": "± 7783.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 158457.55,
            "range": "± 34968.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6413152.1,
            "range": "± 121146.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1023.13,
            "range": "± 20.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4381.97,
            "range": "± 98.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1533.75,
            "range": "± 47.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5725.74,
            "range": "± 91.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5215.93,
            "range": "± 93.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12387.5,
            "range": "± 153.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 998.81,
            "range": "± 14.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 153.37,
            "range": "± 1.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 544414.3,
            "range": "± 11982.94",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "7f7064f227cc6de711aad25f84d475eb4a6840e1",
          "message": "Enable callbacks with Grain call_fn via CallFnOptions",
          "timestamp": "2026-12-28T17:29:59+08:00",
          "tree_id": "d4bf5f051d0bad9d8bc60e1c08099f6b6619e586",
          "url": "https://github.com/schungx/rhai/commit/7f7064f227cc6de711aad25f84d475eb4a6840e1"
        },
        "date": 1798450418175,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 232560.7,
            "range": "± 6564.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.21,
            "range": "± 0.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 35.12,
            "range": "± 0.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 274.69,
            "range": "± 6.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 615.62,
            "range": "± 8.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 630.99,
            "range": "± 17.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2478928,
            "range": "± 54257.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 252.36,
            "range": "± 4.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 279.8,
            "range": "± 4.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5616.46,
            "range": "± 77.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4814.95,
            "range": "± 123.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6240.04,
            "range": "± 144.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 89.61,
            "range": "± 1.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 125.23,
            "range": "± 6.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 53.84,
            "range": "± 1.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 53.7,
            "range": "± 6.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 51.98,
            "range": "± 3.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 670389.5,
            "range": "± 26998.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1165327.09,
            "range": "± 35181.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1058423.1,
            "range": "± 66331.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6505.63,
            "range": "± 224.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2691.41,
            "range": "± 43.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 455.91,
            "range": "± 9.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 473.17,
            "range": "± 15.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 151.19,
            "range": "± 3.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 172.67,
            "range": "± 8.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 364.04,
            "range": "± 23.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 380.77,
            "range": "± 13.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 137.09,
            "range": "± 4.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 184.42,
            "range": "± 5.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 98.3,
            "range": "± 5.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 101.04,
            "range": "± 3.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 117.79,
            "range": "± 4.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 167.49,
            "range": "± 4.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 190.69,
            "range": "± 8.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 188.19,
            "range": "± 8.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 107980.85,
            "range": "± 3823.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 167630.52,
            "range": "± 13779.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 167178.6,
            "range": "± 8089.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6582735.8,
            "range": "± 259652.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1061.32,
            "range": "± 23.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4649.86,
            "range": "± 100.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1571.88,
            "range": "± 29.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6033.9,
            "range": "± 101.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5393.11,
            "range": "± 157.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 13059.99,
            "range": "± 342.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1087.57,
            "range": "± 25.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 172.91,
            "range": "± 6.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 568040.97,
            "range": "± 18434.62",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "bc03cbf400fb6c62de3ef139b29dc8ede2321501",
          "message": "Add callbacks support for Vm::call_fn",
          "timestamp": "2026-12-28T18:57:54+08:00",
          "tree_id": "078076b7ef1f85b7ba42a95700780228cab89475",
          "url": "https://github.com/schungx/rhai/commit/bc03cbf400fb6c62de3ef139b29dc8ede2321501"
        },
        "date": 1798455712755,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 320069.85,
            "range": "± 14283.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 29.08,
            "range": "± 0.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 65.33,
            "range": "± 1.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 380.72,
            "range": "± 5.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 892.33,
            "range": "± 12.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 900.23,
            "range": "± 12.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3515547.5,
            "range": "± 63926.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 343.55,
            "range": "± 4.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 380.86,
            "range": "± 7.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 7988.15,
            "range": "± 68.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6803.66,
            "range": "± 108.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8788.29,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 127.01,
            "range": "± 3.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 180.07,
            "range": "± 10.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.64,
            "range": "± 1.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.64,
            "range": "± 0.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.12,
            "range": "± 1.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1024207.93,
            "range": "± 17632.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1571076.4,
            "range": "± 15278.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1391465.2,
            "range": "± 25705.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9274.76,
            "range": "± 55.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3837.13,
            "range": "± 27.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 693.44,
            "range": "± 8.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 726.88,
            "range": "± 6.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 233.66,
            "range": "± 3.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 257.14,
            "range": "± 4.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 543.16,
            "range": "± 10.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 597.43,
            "range": "± 3.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 189.66,
            "range": "± 5.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 255.91,
            "range": "± 3.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 153.9,
            "range": "± 5.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 154.49,
            "range": "± 3.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 173.9,
            "range": "± 5.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 254.96,
            "range": "± 7.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 285.05,
            "range": "± 5.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 283.2,
            "range": "± 6.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 155421.52,
            "range": "± 2371.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 238531.35,
            "range": "± 3356.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 237373.22,
            "range": "± 5478.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10346880.8,
            "range": "± 77251.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1498.06,
            "range": "± 27.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6539.08,
            "range": "± 105.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2233.24,
            "range": "± 184.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8622.71,
            "range": "± 186.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7772.95,
            "range": "± 105.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17468.56,
            "range": "± 583.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1454.83,
            "range": "± 32.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 235.9,
            "range": "± 5.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 827620.6,
            "range": "± 9189.52",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "4eed352505f859c0977883da6ded05517c23c70e",
          "message": "Add callbacks support for Vm::call_fn",
          "timestamp": "2026-12-29T09:42:21+08:00",
          "tree_id": "d07aefba8c9d19f742b308527d5ca7e42015a76b",
          "url": "https://github.com/schungx/rhai/commit/4eed352505f859c0977883da6ded05517c23c70e"
        },
        "date": 1798508776701,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 363791.44,
            "range": "± 24004.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 19.72,
            "range": "± 0.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 52.4,
            "range": "± 2.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 340.45,
            "range": "± 6.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 921.31,
            "range": "± 11.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 947.23,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3709587.5,
            "range": "± 41554.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 355.86,
            "range": "± 5.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 385.51,
            "range": "± 6.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8683.13,
            "range": "± 114.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7370.21,
            "range": "± 147.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8890.84,
            "range": "± 221.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 126.67,
            "range": "± 1.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 182.81,
            "range": "± 3.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 79.88,
            "range": "± 1.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 79.92,
            "range": "± 1.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 80.25,
            "range": "± 1.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1043091.1,
            "range": "± 13011.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1765962.6,
            "range": "± 15609.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1558657,
            "range": "± 20724.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9523.82,
            "range": "± 128.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3950.95,
            "range": "± 62.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 745.82,
            "range": "± 28.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 777.07,
            "range": "± 11.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 224.43,
            "range": "± 5.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 263.61,
            "range": "± 7.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 552.05,
            "range": "± 8.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 569.61,
            "range": "± 13.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 196.56,
            "range": "± 5.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 258.58,
            "range": "± 8.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 148.12,
            "range": "± 2.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 148.28,
            "range": "± 3.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 162.13,
            "range": "± 3.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 241.66,
            "range": "± 4.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 263.69,
            "range": "± 8.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 278.46,
            "range": "± 5.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 157611.8,
            "range": "± 3204.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 243672.4,
            "range": "± 4466.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 231555.12,
            "range": "± 3369.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9624273.4,
            "range": "± 146087.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1612.06,
            "range": "± 24.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 7032.72,
            "range": "± 113.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2381.25,
            "range": "± 46.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9226.77,
            "range": "± 199.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8491.88,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 19691.03,
            "range": "± 265.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1569.68,
            "range": "± 18.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 233.19,
            "range": "± 3.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 834515.95,
            "range": "± 6715.51",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "2fe762df3d25ac4dadf3c4476919eb52a67d0ed9",
          "message": "Add callbacks support for Vm::call_fn",
          "timestamp": "2026-12-30T10:37:15+08:00",
          "tree_id": "caad60cc8dd24e6b2d4fd1d8af1b2b64f553faba",
          "url": "https://github.com/schungx/rhai/commit/2fe762df3d25ac4dadf3c4476919eb52a67d0ed9"
        },
        "date": 1798598489487,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 405380.44,
            "range": "± 9397.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.46,
            "range": "± 0.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 69.6,
            "range": "± 3.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 547.22,
            "range": "± 23.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1150.74,
            "range": "± 19.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1063.2,
            "range": "± 12.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4609097.5,
            "range": "± 79416.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 402.66,
            "range": "± 8.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 414.28,
            "range": "± 11.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10216.66,
            "range": "± 272.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8688.96,
            "range": "± 110.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10651.13,
            "range": "± 164.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 133.18,
            "range": "± 4.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 195.68,
            "range": "± 6.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 83.05,
            "range": "± 1.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 83.11,
            "range": "± 1.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 83.02,
            "range": "± 1.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1338776,
            "range": "± 35390.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 2003652.62,
            "range": "± 102416.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1923980.77,
            "range": "± 94264.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10820.31,
            "range": "± 169.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4772.98,
            "range": "± 82.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 870.01,
            "range": "± 46.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 924.71,
            "range": "± 39.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 264.66,
            "range": "± 5.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 315.2,
            "range": "± 5.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 660.08,
            "range": "± 17.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 696.79,
            "range": "± 12.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 228.35,
            "range": "± 4.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 291.93,
            "range": "± 3.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 167.87,
            "range": "± 2.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 168.57,
            "range": "± 2.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 199.5,
            "range": "± 1.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 337.87,
            "range": "± 6.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 347.43,
            "range": "± 12.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 353.49,
            "range": "± 5.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 185969.74,
            "range": "± 6992.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 288090.23,
            "range": "± 4475.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 284854.67,
            "range": "± 7890.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11230858,
            "range": "± 349255.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1885.99,
            "range": "± 20.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8162.27,
            "range": "± 150.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2944.01,
            "range": "± 46.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 10943.89,
            "range": "± 97.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 9920.33,
            "range": "± 360.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 23155.89,
            "range": "± 333.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1796.72,
            "range": "± 48.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 264.63,
            "range": "± 11.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 983990.6,
            "range": "± 40990.49",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "ce0f6d51dd841cecbf72e00bd4062fcb2a8e1469",
          "message": "Improve SKILL and CHEATSHEET",
          "timestamp": "2026-12-30T11:09:45+08:00",
          "tree_id": "58b603c069006863eff5dc658fca0725594c6a04",
          "url": "https://github.com/schungx/rhai/commit/ce0f6d51dd841cecbf72e00bd4062fcb2a8e1469"
        },
        "date": 1798600908163,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 315501.31,
            "range": "± 11776.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.15,
            "range": "± 0.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 64.25,
            "range": "± 1.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 393.42,
            "range": "± 6.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 910.08,
            "range": "± 11.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 914.32,
            "range": "± 12.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3591258.3,
            "range": "± 32766.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 348.95,
            "range": "± 4.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 374.08,
            "range": "± 5.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8186.36,
            "range": "± 147.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6897.1,
            "range": "± 228.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8952.25,
            "range": "± 50.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 126.8,
            "range": "± 4.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 180.27,
            "range": "± 4.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.07,
            "range": "± 1.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 72.9,
            "range": "± 1.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 72.92,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1003508,
            "range": "± 29513.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1880926,
            "range": "± 48481.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1411446.7,
            "range": "± 14178.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9197.03,
            "range": "± 113.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3783.2,
            "range": "± 58.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 711.23,
            "range": "± 10.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 721.39,
            "range": "± 16.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 229.43,
            "range": "± 3.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 255.99,
            "range": "± 7.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 536.43,
            "range": "± 8.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 641.78,
            "range": "± 8.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 197.23,
            "range": "± 5.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 271.14,
            "range": "± 4.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 155.1,
            "range": "± 2.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 156.78,
            "range": "± 4.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 165.05,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 247.77,
            "range": "± 1.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 304.4,
            "range": "± 6.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 271.07,
            "range": "± 3.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 161808.02,
            "range": "± 4190.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 237523.42,
            "range": "± 3373.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 234035.65,
            "range": "± 3980.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10210132,
            "range": "± 118085.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1555.68,
            "range": "± 25.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6618.67,
            "range": "± 81.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2289.71,
            "range": "± 30.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8608.09,
            "range": "± 77.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7777.17,
            "range": "± 70.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17456.01,
            "range": "± 220.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1439.16,
            "range": "± 16.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 245.12,
            "range": "± 5.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 855973.8,
            "range": "± 10799.65",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "e3fe7ef94f57d5f6524824b0f8e6684d3de59f3e",
          "message": "Do not write-back property change for script methods in Grain",
          "timestamp": "2026-12-30T23:36:53+08:00",
          "tree_id": "eede7c8bec488135d1b3e762e3dee0c2e1d1ee72",
          "url": "https://github.com/schungx/rhai/commit/e3fe7ef94f57d5f6524824b0f8e6684d3de59f3e"
        },
        "date": 1798645597325,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 377498.15,
            "range": "± 23511.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 24.64,
            "range": "± 1.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 60.02,
            "range": "± 1.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 359.15,
            "range": "± 7.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 972.71,
            "range": "± 25.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 985.83,
            "range": "± 41.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3758497.2,
            "range": "± 92002.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 372.91,
            "range": "± 16.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 406.84,
            "range": "± 6.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 9099.58,
            "range": "± 187.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7662.2,
            "range": "± 144.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9167.32,
            "range": "± 151.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 129.28,
            "range": "± 5.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 186.59,
            "range": "± 2.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 81.71,
            "range": "± 1.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 81.9,
            "range": "± 1.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 81.81,
            "range": "± 1.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1062255.11,
            "range": "± 18248.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1799990.65,
            "range": "± 31668.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1579339.3,
            "range": "± 38847.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9674.71,
            "range": "± 182.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3994.43,
            "range": "± 80.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 740.98,
            "range": "± 18.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 796.45,
            "range": "± 15.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 226.71,
            "range": "± 4.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 261.01,
            "range": "± 7.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 556.16,
            "range": "± 11.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 588.72,
            "range": "± 11.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 200.64,
            "range": "± 4.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 264.16,
            "range": "± 12.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 151.43,
            "range": "± 2.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 152.86,
            "range": "± 4.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 166.22,
            "range": "± 9.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 245.1,
            "range": "± 4.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 269.92,
            "range": "± 6.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 287.69,
            "range": "± 5.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 161810.83,
            "range": "± 3641.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 250915.88,
            "range": "± 27575",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 235317.64,
            "range": "± 6363.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9707048.6,
            "range": "± 216011.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1675.19,
            "range": "± 29.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 7318.6,
            "range": "± 163.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2485.63,
            "range": "± 63.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9505.02,
            "range": "± 169.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8823.68,
            "range": "± 187.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 20292.91,
            "range": "± 511.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1618.28,
            "range": "± 37.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 241.64,
            "range": "± 8.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 855973.15,
            "range": "± 22800.78",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "c38eaa50bb2aa1e1da6fb1108df8c8dbe576adaa",
          "message": "Do not write-back property change for script methods in Grain",
          "timestamp": "2026-12-31T09:48:49+08:00",
          "tree_id": "8973b33152bbcba7a3755940700b45e3b2fc15af",
          "url": "https://github.com/schungx/rhai/commit/c38eaa50bb2aa1e1da6fb1108df8c8dbe576adaa"
        },
        "date": 1798685156979,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 242218.31,
            "range": "± 7133.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 14.19,
            "range": "± 0.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 36.23,
            "range": "± 0.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 251.82,
            "range": "± 38.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 654.6,
            "range": "± 22.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 684.22,
            "range": "± 57.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2529945.6,
            "range": "± 53151.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 250.79,
            "range": "± 9.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 277.77,
            "range": "± 11.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5662.76,
            "range": "± 142.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4793.92,
            "range": "± 72.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6299.16,
            "range": "± 2111.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 89.61,
            "range": "± 36.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 125.54,
            "range": "± 2.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 55.16,
            "range": "± 0.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 55.13,
            "range": "± 0.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 56.56,
            "range": "± 36.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 682265.2,
            "range": "± 14338.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1166556.2,
            "range": "± 40455.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1111318.2,
            "range": "± 23988.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6520.32,
            "range": "± 196.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2735.38,
            "range": "± 100.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 473.08,
            "range": "± 8.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 490.8,
            "range": "± 12.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 154.18,
            "range": "± 2.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 182.12,
            "range": "± 9.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 363.34,
            "range": "± 10.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 365.01,
            "range": "± 7.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 156.88,
            "range": "± 3.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 183.07,
            "range": "± 8.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 101.29,
            "range": "± 2.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 101.03,
            "range": "± 3.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 117.34,
            "range": "± 3.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 182.45,
            "range": "± 6.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 202.55,
            "range": "± 3.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 205.2,
            "range": "± 5.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 111223.03,
            "range": "± 2091.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 175084.7,
            "range": "± 14515.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 166353.83,
            "range": "± 3482.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6572398.35,
            "range": "± 287554.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1049.86,
            "range": "± 17.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4702.52,
            "range": "± 92.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1532.01,
            "range": "± 65.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5994.81,
            "range": "± 190.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5699.21,
            "range": "± 184.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 13223.6,
            "range": "± 449.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1078.13,
            "range": "± 26.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 164.15,
            "range": "± 2.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 585247.95,
            "range": "± 8704.99",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "8e7a167e9330d5989b71c0568ae29d6a13db456c",
          "message": "Fix issue with pure native methods writing back",
          "timestamp": "2026-12-31T12:01:12+08:00",
          "tree_id": "7bf4d86dfe1928ea256ffae3ca73e8f614f9b1d0",
          "url": "https://github.com/schungx/rhai/commit/8e7a167e9330d5989b71c0568ae29d6a13db456c"
        },
        "date": 1798689947914,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 267539.48,
            "range": "± 37217.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 16.3,
            "range": "± 0.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 42.1,
            "range": "± 0.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 264.62,
            "range": "± 4.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 691.73,
            "range": "± 11.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 710.39,
            "range": "± 9.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2747926.5,
            "range": "± 28490.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 271.2,
            "range": "± 7.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 290.82,
            "range": "± 3.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 6556.41,
            "range": "± 90.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 5604.48,
            "range": "± 124.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6798.46,
            "range": "± 73.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 95.93,
            "range": "± 1.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 138.63,
            "range": "± 1.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 60.67,
            "range": "± 0.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 60.69,
            "range": "± 0.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 60.73,
            "range": "± 0.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 848171.2,
            "range": "± 131443.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1505600.7,
            "range": "± 72412.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1321019.6,
            "range": "± 39910.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 8158.63,
            "range": "± 250.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2990.82,
            "range": "± 46.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 542.49,
            "range": "± 7.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 575.12,
            "range": "± 8.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 168.89,
            "range": "± 1.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 193.52,
            "range": "± 3.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 397.65,
            "range": "± 4.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 424.38,
            "range": "± 65.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 170.48,
            "range": "± 23.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 221.43,
            "range": "± 7.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 127.29,
            "range": "± 16.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 113.13,
            "range": "± 1.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 124.11,
            "range": "± 1.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 177.75,
            "range": "± 4.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 193.99,
            "range": "± 6.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 212.55,
            "range": "± 5.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 119401.83,
            "range": "± 2835.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 185118.95,
            "range": "± 1511.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 175894.99,
            "range": "± 823.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6916374.1,
            "range": "± 608318.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1399.89,
            "range": "± 189.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5241.47,
            "range": "± 73.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1821.87,
            "range": "± 32.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6747.84,
            "range": "± 158.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 6290.13,
            "range": "± 964.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 14902.05,
            "range": "± 2608.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1193.41,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 188.06,
            "range": "± 6.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 629303,
            "range": "± 15230.98",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "aea43d204957da4dc1ee6bfd5ff65c377bb8c71a",
          "message": "Fix purity bug",
          "timestamp": "2026-12-31T12:19:27+08:00",
          "tree_id": "301b6cc3a482d3e0e59999ec503e90617e6aca73",
          "url": "https://github.com/schungx/rhai/commit/aea43d204957da4dc1ee6bfd5ff65c377bb8c71a"
        },
        "date": 1798690968693,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 382003.05,
            "range": "± 6735.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 21.26,
            "range": "± 0.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 60.25,
            "range": "± 1.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 399.93,
            "range": "± 4.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 870.89,
            "range": "± 8.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 893.21,
            "range": "± 5.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3835325,
            "range": "± 62251.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 333.45,
            "range": "± 8.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 359.57,
            "range": "± 4.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8614.82,
            "range": "± 104.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7326.17,
            "range": "± 119.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9259.17,
            "range": "± 108.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 119.14,
            "range": "± 1.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 169.57,
            "range": "± 1.33",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.43,
            "range": "± 1.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.45,
            "range": "± 1.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.41,
            "range": "± 0.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 976239.55,
            "range": "± 20783.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1626481.8,
            "range": "± 15957.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1419756.5,
            "range": "± 30677.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9254.14,
            "range": "± 81.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3643.56,
            "range": "± 51.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 719.7,
            "range": "± 17.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 753.18,
            "range": "± 18.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 222.43,
            "range": "± 3.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 260.09,
            "range": "± 3.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 661.39,
            "range": "± 18.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 665.24,
            "range": "± 16.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 183.13,
            "range": "± 2.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 247.96,
            "range": "± 5.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 148.2,
            "range": "± 2.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 145.3,
            "range": "± 4.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 187.83,
            "range": "± 3.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 288.61,
            "range": "± 7.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 313.11,
            "range": "± 5.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 342.54,
            "range": "± 4.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 148310.8,
            "range": "± 1756.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 229579.1,
            "range": "± 3453.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 220703.17,
            "range": "± 3122.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 10514889.1,
            "range": "± 80408.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1657.8,
            "range": "± 159.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6891.97,
            "range": "± 159.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2489.14,
            "range": "± 40.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9275.27,
            "range": "± 96.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8503.25,
            "range": "± 194.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 19106.36,
            "range": "± 154.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1506.22,
            "range": "± 29.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 222.74,
            "range": "± 3.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 780947.3,
            "range": "± 6898.79",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "2b709868a8dc6686cb4e1781aad9dbc9eaa40c4c",
          "message": "Fix purity bug",
          "timestamp": "2027-01-01T10:43:01+08:00",
          "tree_id": "615b1278e8823f9880b15b06b70efc55930153d8",
          "url": "https://github.com/schungx/rhai/commit/2b709868a8dc6686cb4e1781aad9dbc9eaa40c4c"
        },
        "date": 1798772058738,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 314222.3,
            "range": "± 5169.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.83,
            "range": "± 0.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 72.24,
            "range": "± 1.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 407.41,
            "range": "± 10.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 892.72,
            "range": "± 14.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 910.4,
            "range": "± 13.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3537137.3,
            "range": "± 30053.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 364.72,
            "range": "± 4.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 380.44,
            "range": "± 7.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8189.32,
            "range": "± 63.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6741.9,
            "range": "± 63.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8832.85,
            "range": "± 85.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 118.83,
            "range": "± 2.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 169.62,
            "range": "± 3.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 75.2,
            "range": "± 1.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 75.4,
            "range": "± 2.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 75.36,
            "range": "± 2.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1003975.95,
            "range": "± 9705.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1600942,
            "range": "± 28367.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1419518,
            "range": "± 17046.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9307.88,
            "range": "± 100.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3845.68,
            "range": "± 52.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 726.03,
            "range": "± 10.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 759.76,
            "range": "± 5.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 235.48,
            "range": "± 3.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 263.51,
            "range": "± 1.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 517.6,
            "range": "± 6.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 563.03,
            "range": "± 14.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 190.12,
            "range": "± 3.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 248.13,
            "range": "± 6.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 148.63,
            "range": "± 2.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 150.08,
            "range": "± 2.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 172.71,
            "range": "± 6.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 232.9,
            "range": "± 5.69",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 283.91,
            "range": "± 6.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 265.42,
            "range": "± 50.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 162793.98,
            "range": "± 2391.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 238440.66,
            "range": "± 1821.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 233096.77,
            "range": "± 3772.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9363672.3,
            "range": "± 42279.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1522.91,
            "range": "± 22.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6531.15,
            "range": "± 105.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2290.94,
            "range": "± 54.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8582.76,
            "range": "± 119.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7730.5,
            "range": "± 141.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17215.09,
            "range": "± 211.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1447.05,
            "range": "± 14.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 241.01,
            "range": "± 4.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 902699.3,
            "range": "± 12210.86",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "e9e72cb0e777b16f7c10c7b5dfe8097ebb7af194",
          "message": "Fix purity bug",
          "timestamp": "2027-01-01T11:25:18+08:00",
          "tree_id": "7df6d576d3c35e9967e1faa508183657ffd3c8ef",
          "url": "https://github.com/schungx/rhai/commit/e9e72cb0e777b16f7c10c7b5dfe8097ebb7af194"
        },
        "date": 1798774181023,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 235448.47,
            "range": "± 22478.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 13.03,
            "range": "± 0.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 35.34,
            "range": "± 0.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 254.8,
            "range": "± 35.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 638.56,
            "range": "± 32.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 633.05,
            "range": "± 37.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2404131.8,
            "range": "± 115848.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 235.76,
            "range": "± 3.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 262.31,
            "range": "± 17.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5425.01,
            "range": "± 282.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4571.66,
            "range": "± 296.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 5809.6,
            "range": "± 1034.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 83.34,
            "range": "± 8.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 123.09,
            "range": "± 7.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 53.42,
            "range": "± 3.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 52.06,
            "range": "± 17.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 52.74,
            "range": "± 2.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 675440.1,
            "range": "± 23008.59",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1164089.1,
            "range": "± 46824.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1111170.9,
            "range": "± 45874.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6287.97,
            "range": "± 894.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2874.31,
            "range": "± 128.31",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 476.22,
            "range": "± 13.78",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 487.56,
            "range": "± 31.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 151.82,
            "range": "± 7.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 177.58,
            "range": "± 6.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 352.43,
            "range": "± 9.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 352.12,
            "range": "± 16.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 135.97,
            "range": "± 3.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 178.87,
            "range": "± 8.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 99.7,
            "range": "± 47.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 100.79,
            "range": "± 3.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 117.34,
            "range": "± 3.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 161.97,
            "range": "± 5.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 187.65,
            "range": "± 4.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 183.71,
            "range": "± 8.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 106387.68,
            "range": "± 3955.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 171289.4,
            "range": "± 8723.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 165465.55,
            "range": "± 22060.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6438322.5,
            "range": "± 215921.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1066.95,
            "range": "± 31.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4611.41,
            "range": "± 157.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1702.47,
            "range": "± 33.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5961.52,
            "range": "± 106.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5465.21,
            "range": "± 226.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12827.57,
            "range": "± 224.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1055.62,
            "range": "± 41.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 167.31,
            "range": "± 2.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 578101.6,
            "range": "± 16801.79",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "c4dbb557c8ed540f0d7f87318734ca474b34507e",
          "message": "Fix purity bug",
          "timestamp": "2027-01-01T11:46:26+08:00",
          "tree_id": "365d4e7d0bc13225b3a2f1c45f1b9f5db73a5002",
          "url": "https://github.com/schungx/rhai/commit/c4dbb557c8ed540f0d7f87318734ca474b34507e"
        },
        "date": 1798775458212,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 378550.42,
            "range": "± 9308.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 22.26,
            "range": "± 0.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 55.69,
            "range": "± 1.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 368.45,
            "range": "± 12.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 958.86,
            "range": "± 12.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 986.33,
            "range": "± 26.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3758597.05,
            "range": "± 56752.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 377.01,
            "range": "± 8.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 407.31,
            "range": "± 6.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 9017.35,
            "range": "± 128.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7761.34,
            "range": "± 184.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9284.15,
            "range": "± 223.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 130.4,
            "range": "± 6.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 190.1,
            "range": "± 30.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.94,
            "range": "± 2.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 83.12,
            "range": "± 3.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.68,
            "range": "± 4.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1074393.9,
            "range": "± 46380.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1814272.6,
            "range": "± 51306.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1598787.8,
            "range": "± 112127.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9760.9,
            "range": "± 167.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4049.45,
            "range": "± 128.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 777.5,
            "range": "± 30.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 812.74,
            "range": "± 29.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 232.35,
            "range": "± 8.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 266.33,
            "range": "± 5.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 526.07,
            "range": "± 11.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 568.57,
            "range": "± 15.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 202.75,
            "range": "± 5.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 265.42,
            "range": "± 27.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 152.37,
            "range": "± 5.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 153.82,
            "range": "± 3.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 171.1,
            "range": "± 6.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 247.27,
            "range": "± 17.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 270.3,
            "range": "± 10.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 289.06,
            "range": "± 11.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 163040.01,
            "range": "± 3345.67",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 252417.6,
            "range": "± 5307.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 238536.37,
            "range": "± 3547.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9550420.6,
            "range": "± 131483.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1697.01,
            "range": "± 36.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 7357.51,
            "range": "± 158.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2501.14,
            "range": "± 46.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9457.23,
            "range": "± 210.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8837.01,
            "range": "± 130.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 20605.45,
            "range": "± 349.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1654.2,
            "range": "± 20.03",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 242.05,
            "range": "± 8.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 862553.05,
            "range": "± 17858.03",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "c1dcfa7fe61ca3dba715b0b6021ce1893733bcdf",
          "message": "Fix purity bug",
          "timestamp": "2027-01-01T12:10:13+08:00",
          "tree_id": "027b54fd9a157f259665eb8f4ac87562a750cd2c",
          "url": "https://github.com/schungx/rhai/commit/c1dcfa7fe61ca3dba715b0b6021ce1893733bcdf"
        },
        "date": 1798776855721,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 379205.29,
            "range": "± 11111",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 20.79,
            "range": "± 1.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 54.48,
            "range": "± 1.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 394.32,
            "range": "± 5.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 961.65,
            "range": "± 23.34",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 986.68,
            "range": "± 15.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3759879.9,
            "range": "± 149441.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 377.53,
            "range": "± 6.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 406.68,
            "range": "± 5.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 9054.48,
            "range": "± 145.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7607.94,
            "range": "± 102.62",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9286.53,
            "range": "± 147.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 130.45,
            "range": "± 15.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 189.33,
            "range": "± 4.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 82.68,
            "range": "± 1.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 82.75,
            "range": "± 1.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 82.91,
            "range": "± 1.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1075096.7,
            "range": "± 26737.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1830954.8,
            "range": "± 25780.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1600960.6,
            "range": "± 21369.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9778.45,
            "range": "± 180.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4051.04,
            "range": "± 84.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 762.67,
            "range": "± 12.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 805.18,
            "range": "± 9.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 233.24,
            "range": "± 5.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 266.67,
            "range": "± 8.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 529.27,
            "range": "± 44.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 564.38,
            "range": "± 19.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 202.58,
            "range": "± 6.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 266.26,
            "range": "± 13.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 152.64,
            "range": "± 3.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 153.92,
            "range": "± 2.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 170.74,
            "range": "± 5.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 247.57,
            "range": "± 25.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 271.12,
            "range": "± 9.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 287.04,
            "range": "± 4.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 173909.92,
            "range": "± 19853.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 251567.93,
            "range": "± 11027.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 237537.57,
            "range": "± 10161.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9526321.2,
            "range": "± 154352.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1708.47,
            "range": "± 42.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 7322.47,
            "range": "± 96.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2524.55,
            "range": "± 61.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9542.92,
            "range": "± 116.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8792.09,
            "range": "± 82.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 20610.21,
            "range": "± 614.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1671.56,
            "range": "± 23.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 255.68,
            "range": "± 4.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 863141,
            "range": "± 21088.34",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8185b575ba503f28bb492acb8005fb055d69e886",
          "message": "Merge pull request #1320 from schungx/master\n\nGeneral bug fix on pure methods and write-back",
          "timestamp": "2027-01-01T12:16:52+08:00",
          "tree_id": "027b54fd9a157f259665eb8f4ac87562a750cd2c",
          "url": "https://github.com/schungx/rhai/commit/8185b575ba503f28bb492acb8005fb055d69e886"
        },
        "date": 1798777253075,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 266384.8,
            "range": "± 14922.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 16.22,
            "range": "± 0.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 41.4,
            "range": "± 5.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 310.2,
            "range": "± 7.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 790.8,
            "range": "± 48.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 717.03,
            "range": "± 21.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2706471.2,
            "range": "± 69023.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 273.71,
            "range": "± 5.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 293.16,
            "range": "± 2.06",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 6470.99,
            "range": "± 618.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 6168.89,
            "range": "± 790.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 6585.33,
            "range": "± 202.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 95.58,
            "range": "± 2.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 138.45,
            "range": "± 10.08",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 60.81,
            "range": "± 1.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 59.45,
            "range": "± 1.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 59.18,
            "range": "± 1.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 788104,
            "range": "± 26330.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1333288.38,
            "range": "± 30237.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1180446.2,
            "range": "± 23373.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 7130.05,
            "range": "± 303.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2962.95,
            "range": "± 16.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 563.71,
            "range": "± 7.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 584.67,
            "range": "± 16.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 168.44,
            "range": "± 3.74",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 192.02,
            "range": "± 17.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 378.56,
            "range": "± 33.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 457.84,
            "range": "± 14.05",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 148.64,
            "range": "± 5.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 195.27,
            "range": "± 3.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 127.47,
            "range": "± 16.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 127.63,
            "range": "± 18.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 124.56,
            "range": "± 3.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 173.92,
            "range": "± 4.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 193.74,
            "range": "± 3.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 203.73,
            "range": "± 6.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 119241.96,
            "range": "± 768.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 184975.25,
            "range": "± 1860.15",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 175535.28,
            "range": "± 4193.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6746817.8,
            "range": "± 1046808.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1413.55,
            "range": "± 26.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 5300.1,
            "range": "± 109.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1835.68,
            "range": "± 37.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 6722.38,
            "range": "± 240.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 6305.7,
            "range": "± 199.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 14833.93,
            "range": "± 2216.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1207.02,
            "range": "± 138.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 187.61,
            "range": "± 1.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 628221.2,
            "range": "± 9218.29",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "b4d9a2ec1fe3419878658a43b7165b9792df6c9e",
          "message": "Remove warning",
          "timestamp": "2027-01-01T18:40:08+08:00",
          "tree_id": "0adc5ebb9d13da8d5a94883daae5b41ce118195d",
          "url": "https://github.com/schungx/rhai/commit/b4d9a2ec1fe3419878658a43b7165b9792df6c9e"
        },
        "date": 1798800221732,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 216235.23,
            "range": "± 7436.29",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 12.21,
            "range": "± 1.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 35.5,
            "range": "± 2.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 246.28,
            "range": "± 5.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 614.33,
            "range": "± 195.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 622.77,
            "range": "± 41.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 2309136.1,
            "range": "± 32713.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 236.69,
            "range": "± 5.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 278.83,
            "range": "± 19.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 5642.81,
            "range": "± 127.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 4554.65,
            "range": "± 59.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 5778.19,
            "range": "± 54.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 82.8,
            "range": "± 0.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 117.72,
            "range": "± 10.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 51.4,
            "range": "± 0.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 51.43,
            "range": "± 0.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 51.24,
            "range": "± 0.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 639242.8,
            "range": "± 13343.02",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1103211.7,
            "range": "± 10914.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1150782.4,
            "range": "± 173328.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 6144.25,
            "range": "± 61.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 2664.09,
            "range": "± 124.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 458.78,
            "range": "± 6.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 489.7,
            "range": "± 58.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 150.84,
            "range": "± 2.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 171.38,
            "range": "± 6.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 318.18,
            "range": "± 4.28",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 334.67,
            "range": "± 210.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 129.53,
            "range": "± 3.91",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 175.97,
            "range": "± 8.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 98.65,
            "range": "± 3.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 99.81,
            "range": "± 2.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 113.66,
            "range": "± 2.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 153.64,
            "range": "± 1.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 183.58,
            "range": "± 4.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 176.1,
            "range": "± 3.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 100623.59,
            "range": "± 2342.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 160774.77,
            "range": "± 6350.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 157124.76,
            "range": "± 62538.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 6056051.5,
            "range": "± 191680.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1119.27,
            "range": "± 24.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 4528,
            "range": "± 335.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 1516.75,
            "range": "± 35.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 5914.62,
            "range": "± 3217.32",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 5369.86,
            "range": "± 233.93",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 12557.64,
            "range": "± 230.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1047.27,
            "range": "± 268.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 167.24,
            "range": "± 18.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 553481.38,
            "range": "± 4834.42",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a05d24d573a5f3cd34e4f4feeb7362cd3648a11d",
          "message": "Merge pull request #1327 from Vedantaware15/closure-captured-constant\n\nKeep captured constants constant in optimized closures",
          "timestamp": "2027-01-01T18:45:17+08:00",
          "tree_id": "757c2b34173a361987f87ecf364ad1048f0fe884",
          "url": "https://github.com/schungx/rhai/commit/a05d24d573a5f3cd34e4f4feeb7362cd3648a11d"
        },
        "date": 1798800536190,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 325124.97,
            "range": "± 7522.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.96,
            "range": "± 0.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 65.05,
            "range": "± 2.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 386.3,
            "range": "± 9.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 905.49,
            "range": "± 16.04",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 925.71,
            "range": "± 19.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3555387.2,
            "range": "± 18994.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 359.95,
            "range": "± 4.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 380.25,
            "range": "± 5.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8115.1,
            "range": "± 78.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7013.37,
            "range": "± 82.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8977.92,
            "range": "± 82.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 118.71,
            "range": "± 2.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 170.63,
            "range": "± 6.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.41,
            "range": "± 1.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.63,
            "range": "± 1.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.16,
            "range": "± 1.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1058253.7,
            "range": "± 29961.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1593299.4,
            "range": "± 19555.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1394057.5,
            "range": "± 13276.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9199.17,
            "range": "± 48.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3786.72,
            "range": "± 35.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 672.43,
            "range": "± 5.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 700.47,
            "range": "± 10.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 234.31,
            "range": "± 1.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 279.55,
            "range": "± 17.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 495.24,
            "range": "± 10.84",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 537.49,
            "range": "± 9.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 191.22,
            "range": "± 5.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 251.87,
            "range": "± 6.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 149.84,
            "range": "± 1.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 148.62,
            "range": "± 2.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 172.24,
            "range": "± 5.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 230.3,
            "range": "± 4.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 299.79,
            "range": "± 143.97",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 264.6,
            "range": "± 30.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 176944.72,
            "range": "± 4429.89",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 247846.23,
            "range": "± 7435.64",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 253611.65,
            "range": "± 11281.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9545106.3,
            "range": "± 72985.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1586.36,
            "range": "± 19.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6562.43,
            "range": "± 75.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2253.6,
            "range": "± 36.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8538.5,
            "range": "± 153.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7824.42,
            "range": "± 102.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17281.51,
            "range": "± 171.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1462.37,
            "range": "± 11.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 245.94,
            "range": "± 5.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 855288.4,
            "range": "± 11197.58",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "a9137ce53036c61c572e0a2c14c9d0423fc514df",
          "message": "Bump version",
          "timestamp": "2027-01-01T22:14:06+08:00",
          "tree_id": "831bf7693e929a908f71e2999c2c8b827c048328",
          "url": "https://github.com/schungx/rhai/commit/a9137ce53036c61c572e0a2c14c9d0423fc514df"
        },
        "date": 1798813055774,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 318959.58,
            "range": "± 6566.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 23.92,
            "range": "± 0.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 64.17,
            "range": "± 1.65",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 396.77,
            "range": "± 6.8",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 913.39,
            "range": "± 29.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 949.42,
            "range": "± 10.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3458597.8,
            "range": "± 24280.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 343.29,
            "range": "± 4.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 375.84,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8084.33,
            "range": "± 71.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7012.9,
            "range": "± 75.96",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 8970.85,
            "range": "± 85.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 118.5,
            "range": "± 2.14",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 171.9,
            "range": "± 2.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 73.54,
            "range": "± 1.07",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 73.49,
            "range": "± 2.11",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 73.68,
            "range": "± 1.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1017820.2,
            "range": "± 242362.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1590403,
            "range": "± 23246.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1404045.9,
            "range": "± 13004.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9196.42,
            "range": "± 102.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3807.71,
            "range": "± 57.79",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 703.58,
            "range": "± 12.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 743.14,
            "range": "± 11.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 232.72,
            "range": "± 3.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 254.98,
            "range": "± 3.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 488.95,
            "range": "± 7.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 537.31,
            "range": "± 3.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 188.93,
            "range": "± 2.45",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 255.85,
            "range": "± 3.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 151.4,
            "range": "± 3.17",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 152.14,
            "range": "± 4.13",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 177.62,
            "range": "± 8.4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 233.56,
            "range": "± 3.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 283.74,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 281.05,
            "range": "± 3.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 194459.59,
            "range": "± 3840.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 249590.9,
            "range": "± 4117.2",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 242163.65,
            "range": "± 3265.24",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9993966.3,
            "range": "± 613622.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1524.12,
            "range": "± 56.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 6669.18,
            "range": "± 58.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2296.71,
            "range": "± 39.54",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 8626.76,
            "range": "± 4704.86",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 7794.12,
            "range": "± 358.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 17491.11,
            "range": "± 292.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1439.82,
            "range": "± 46.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 237.68,
            "range": "± 5.43",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 869957.5,
            "range": "± 10139.9",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "distinct": true,
          "id": "4fead445e23a16f2ac5a13945357f283dec4eb1c",
          "message": "Add new version in CHANGELOG",
          "timestamp": "2027-01-01T23:14:10+08:00",
          "tree_id": "8a5f2c449b23746a2a15f87cd4d1d819dff13215",
          "url": "https://github.com/schungx/rhai/commit/4fead445e23a16f2ac5a13945357f283dec4eb1c"
        },
        "date": 1798816682496,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 405003.1,
            "range": "± 6051.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 25.46,
            "range": "± 0.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 71.94,
            "range": "± 0.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 521.84,
            "range": "± 8.92",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 1032.44,
            "range": "± 18.58",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 1080.06,
            "range": "± 26.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 4294078.65,
            "range": "± 144004.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 383.13,
            "range": "± 12.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 442.73,
            "range": "± 9.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 10295.74,
            "range": "± 361.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 8579.83,
            "range": "± 71.6",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 10718.91,
            "range": "± 129.61",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 133.72,
            "range": "± 3.01",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 194.86,
            "range": "± 5.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 83.55,
            "range": "± 1.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 83.7,
            "range": "± 1.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 83.46,
            "range": "± 4.5",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1307058.11,
            "range": "± 53370.38",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1886451.6,
            "range": "± 353064.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1674277.8,
            "range": "± 239283.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 10773.58,
            "range": "± 1450.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 4667.47,
            "range": "± 825.73",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 869.17,
            "range": "± 112.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 916.77,
            "range": "± 47.52",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 281.83,
            "range": "± 14.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 315.91,
            "range": "± 9.09",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 612.17,
            "range": "± 13.41",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 672.01,
            "range": "± 17.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 215.04,
            "range": "± 2.9",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 291.38,
            "range": "± 2.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 167.39,
            "range": "± 2.95",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 167.08,
            "range": "± 6.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 206.73,
            "range": "± 3.3",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 313.25,
            "range": "± 38.71",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 359.28,
            "range": "± 6.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 371.26,
            "range": "± 11.99",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 205565.21,
            "range": "± 6074.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 312435.4,
            "range": "± 7258.25",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 311998.65,
            "range": "± 9745.51",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 11422057.3,
            "range": "± 249037.44",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1852.93,
            "range": "± 24.27",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 8310.28,
            "range": "± 101.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2868.62,
            "range": "± 31.18",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 11087.15,
            "range": "± 396.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 10130.25,
            "range": "± 90.72",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 22773.71,
            "range": "± 3045.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1829.81,
            "range": "± 43.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 262.9,
            "range": "± 5.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 956937.95,
            "range": "± 7666.62",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "schungx@live.com",
            "name": "Stephen Chung",
            "username": "schungx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f12fc6ed91ec9d84f32adcf18019a3625fa70506",
          "message": "Merge pull request #1338 from yuvalrakavy/compact-script-keep-lines\n\nAdd Engine::compact_script_keep_lines",
          "timestamp": "2027-01-02T09:42:41+08:00",
          "tree_id": "a8d05b67adbcbe043b6d3863dca4f7d143dbe80c",
          "url": "https://github.com/schungx/rhai/commit/f12fc6ed91ec9d84f32adcf18019a3625fa70506"
        },
        "date": 1798854401753,
        "tool": "cargo",
        "benches": [
          {
            "name": "bench_engine_new",
            "value": 368183.34,
            "range": "± 23630.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw",
            "value": 20.11,
            "range": "± 1.49",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_new_raw_core",
            "value": 54.4,
            "range": "± 3.35",
            "unit": "ns/iter"
          },
          {
            "name": "bench_engine_register_fn",
            "value": 347.39,
            "range": "± 6.75",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_get",
            "value": 917.52,
            "range": "± 14.36",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_large_set",
            "value": 956.32,
            "range": "± 31.16",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_loop",
            "value": 3576541.6,
            "range": "± 52295.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_get",
            "value": 354.2,
            "range": "± 6.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_array_small_set",
            "value": 381.14,
            "range": "± 10.88",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call",
            "value": 8830.13,
            "range": "± 203.48",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_call_expression",
            "value": 7469.69,
            "range": "± 381.19",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_deeply_nested",
            "value": 9034.3,
            "range": "± 200.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_literal",
            "value": 126.33,
            "range": "± 3.42",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_number_operators",
            "value": 182.18,
            "range": "± 2.46",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_full",
            "value": 79.85,
            "range": "± 0.7",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_optimized_simple",
            "value": 79.85,
            "range": "± 0.63",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_expression_single",
            "value": 79.86,
            "range": "± 1.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_number",
            "value": 1034540.1,
            "range": "± 11736.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_build",
            "value": 1748331.4,
            "range": "± 30278.53",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_loop_strings_no_build",
            "value": 1544945.8,
            "range": "± 36853.22",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_nested_if",
            "value": 9445,
            "range": "± 321.23",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_switch",
            "value": 3897.16,
            "range": "± 77.47",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_get",
            "value": 730.44,
            "range": "± 10.76",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_large_set",
            "value": 779.66,
            "range": "± 16.37",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_get",
            "value": 226.25,
            "range": "± 7.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_map_small_set",
            "value": 258.99,
            "range": "± 99.55",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_function_call",
            "value": 519.86,
            "range": "± 26.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_module",
            "value": 547.21,
            "range": "± 11.21",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_complex",
            "value": 195.82,
            "range": "± 4.87",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_longer",
            "value": 256.42,
            "range": "± 4.85",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_multiple",
            "value": 147.07,
            "range": "± 3.39",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_scope_single",
            "value": 148.7,
            "range": "± 2.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_field",
            "value": 164.72,
            "range": "± 6.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method",
            "value": 237.92,
            "range": "± 10.66",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_nested",
            "value": 268.08,
            "range": "± 7.12",
            "unit": "ns/iter"
          },
          {
            "name": "bench_type_method_with_params",
            "value": 274.77,
            "range": "± 5.94",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_1000",
            "value": 157595.68,
            "range": "± 3013.26",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_array",
            "value": 244024.45,
            "range": "± 1744.82",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_blob",
            "value": 230133.7,
            "range": "± 6593.1",
            "unit": "ns/iter"
          },
          {
            "name": "bench_iterations_fibonacci",
            "value": 9170554.3,
            "range": "± 110916.98",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_array",
            "value": 1668.53,
            "range": "± 29.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_full",
            "value": 7193.32,
            "range": "± 155.56",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_map",
            "value": 2419.57,
            "range": "± 82.57",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_full",
            "value": 9371.07,
            "range": "± 190.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_optimize_simple",
            "value": 8552.25,
            "range": "± 160.68",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_primes",
            "value": 19979.85,
            "range": "± 600.81",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_simple",
            "value": 1568.82,
            "range": "± 26.83",
            "unit": "ns/iter"
          },
          {
            "name": "bench_parse_single",
            "value": 237.64,
            "range": "± 2.77",
            "unit": "ns/iter"
          },
          {
            "name": "bench_eval_primes",
            "value": 827793.95,
            "range": "± 10843.46",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}