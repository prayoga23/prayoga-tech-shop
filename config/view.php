<?php

$compiledPath = env('VIEW_COMPILED_PATH');

if (! $compiledPath) {
    $defaultPath = storage_path('framework/views');

    if (! is_dir($defaultPath)) {
        @mkdir($defaultPath, 0775, true);
    }

    if (is_dir($defaultPath) && is_writable($defaultPath)) {
        $compiledPath = realpath($defaultPath) ?: $defaultPath;
    } else {
        $tempPath = sys_get_temp_dir() . '/framework/views';
        if (! is_dir($tempPath)) {
            @mkdir($tempPath, 0775, true);
        }
        $compiledPath = is_writable($tempPath) ? $tempPath : sys_get_temp_dir();
    }
}

return [

    /*
    |--------------------------------------------------------------------------
    | View Storage Paths
    |--------------------------------------------------------------------------
    |
    | Most templating systems load templates from disk. Here you may specify
    | an array of paths that should be checked for your views. Of course
    | the usual Laravel view path has already been registered for you.
    |
    */

    'paths' => [
        resource_path('views'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Compiled View Path
    |--------------------------------------------------------------------------
    |
    | This option determines where all the compiled Blade templates will be
    | stored for your application. Typically, this is within the storage
    | directory. However, as usual, you are free to change this value.
    |
    */

    'compiled' => $compiledPath,

];
