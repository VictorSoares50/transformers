const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');

function styles() {
    return gulp.src('./src/styles/*.scss')
    .pipe(sass({ style: 'compressed' }))
    .pipe(gulp.dest('./dist/css'));
}

exports.default = gulp.parallel(styles);
exports.watch = function() {
    gulp.watch('./src/styles/*.scss', gulp.parallel(styles))
}